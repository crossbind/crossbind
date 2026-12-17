import { checkDrawInput, measureDrawInput } from './input.mjs';
import { drawCheckpoints } from './interleave.mjs';

// Keep all four submissions in the same turn. Awaiting the cancellation or
// the mark before submitting the acknowledgement would mask queue inversions.
export async function measureQueueInput(invoke, bindings) {
    const records = new Map();
    const call = (options, listener) => invoke('benchprobe.queue', options, listener);
    const mount = async options => {
        const generation = await call({ action: 'mount', ...options });
        if (!Number.isSafeInteger(generation) || generation < 1) throw Error('Missing editor generation');
        return generation;
    };
    const watch = generation => {
        const controller = new AbortController();
        const result = call({ action: 'watch', generation }, { signal: controller.signal })
            .then(() => false, reason => reason?.name === 'AbortError');
        return { controller, result };
    };
    let generation;
    let current;
    const ordered = async (_, options, listener) => {
        if (options.action === 'mount') {
            generation = await mount(options);
            return;
        }
        const send = (action, id) => call({ generation, action, id });
        if (options.action === 'start') current = watch(generation);
        if (options.action === 'ack') {
            const { id } = options;
            const { controller, result } = current;
            controller.abort();
            const [aborted, , , record] = await Promise.all([
                result, send('mark', id), send('ack', id), send('follow', id),
            ]);
            if (!aborted || record?.id !== id || records.has(id)) throw Error('Incomplete input sequence');
            records.set(id, record);
            return;
        }
        if (options.action === 'unmount') current?.controller.abort();
        return call({ ...options, generation }, listener);
    };
    const report = await measureDrawInput(ordered, bindings, false, true);
    for (const row of report.rows) {
        for (const sample of row.samples) sample.queue = records.get(sample.id);
    }
    checkQueueInput(report);
    await checkRemount(call, mount, watch);
    return report;
}

// A late cancellation and an update from the previous mount must not
// affect a replacement editor, even if both use the same serial number.
async function checkRemount(call, mount, watch) {
    const previous = await mount();
    const stale = watch(previous);
    let active = previous;
    let fresh;
    try {
        await call({ action: 'unmount', generation: previous });
        active = await mount();
        if (active === previous) throw Error('Reused editor generation');
        fresh = watch(active);
        stale.controller.abort();
        for (const action of ['mark', 'ack', 'unmount']) {
            await call({ action, generation: previous, id: 1 }).then(
                () => { throw Error('Accepted stale command ' + action); },
                reason => { if (!String(reason).includes('Stale editor')) throw reason; },
            );
        }
        const state = await call({ action: 'state', generation: active });
        if (!state.watching || !await stale.result) throw Error('Stale cancellation affected replacement');
        const read = () => call({ action: 'state', generation: active });
        const before = Array.from({ length: 32 }, read);
        // Give dispatchApp's ready transport reaction a turn to post the
        // reads. Don't wait for any replies before sending the cancellation.
        await Promise.resolve();
        fresh.controller.abort();
        const after = Array.from({ length: 32 }, read);
        const states = await Promise.all([...before, ...after]);
        if (!await fresh.result || states.some((s, i) => s.watching !== (i < before.length))) {
            throw Error('Replacement cancellation missing or out of order');
        }
    } finally {
        stale.controller.abort();
        fresh?.controller.abort();
        await call({ action: 'unmount', generation: active });
    }
}

export function checkQueueInput(report) {
    checkDrawInput(report, false, true);
    // Older captures predate the four short-request timings. Accept them
    // only when the measurements are absent throughout the run.
    const hasProbes = 'probes' in report.rows[1].samples[0].producer;
    for (const row of report.rows) {
        for (const { id, queue, edit, answer, producer } of row.samples) {
            const { cancelled, marked, followed } = queue ?? {};
            if (queue?.id !== id || ![cancelled, marked, followed].every(Number.isFinite) ||
                cancelled < edit || marked < cancelled || answer < marked || followed < answer) {
                throw Error('Invalid cancellation, mark, acknowledgement or follow-up order');
            }
            if (!producer) continue;
            const { probes, high } = producer;
            if (!hasProbes && !('probes' in producer)) continue;
            if (!hasProbes || !Array.isArray(probes) || probes.length !== drawCheckpoints.length ||
                drawCheckpoints.some((sent, i) => {
                    const p = probes[i];
                    return !Number.isFinite(p?.elapsed) || p.elapsed < 0 ||
                        !Number.isInteger(p.waiting) || p.waiting < 0 || p.waiting > Math.min(high, sent);
                })) {
                throw Error('Invalid queue probes');
            }
        }
    }
    return hasProbes;
}
