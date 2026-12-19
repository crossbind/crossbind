import { invoke, runNative, runNativeBatch } from '@crossbind/core-app-page';
import { summary } from './measure.mjs';
import { smallGroups } from './groups.mjs';

// Rotate every alternative through every slot. Each sample is a batch mean.
// Keep the instrumented requests out of the uninstrumented comparisons.
async function compare(cases, samples = 21) {
    const names = Object.keys(cases);
    const observations = Object.fromEntries(names.map(name => [name, []]));
    for (let round = 0; round <= samples; round++) {
        for (let i = 0; i < names.length; i++) {
            const name = names[(i + round) % names.length];
            const { count, task } = cases[name];
            const start = performance.now();
            for (let n = 0; n < count; n++) await task(n);
            const elapsed = performance.now() - start;
            if (round) observations[name].push(elapsed * 1000 / count);
        }
    }
    return Object.fromEntries(names.map(name => [name, { batch: cases[name].count, ...summary(observations[name]) }]));
}

function check(actual, expected) {
    if (actual !== expected) throw Error('Wrong route result ' + actual + ' vs ' + expected);
}

export async function routes(module) {
    const add = fn => ({ count: 128, task: async i => check(await fn(i, 2), i + 2) });
    // Exercise both sides of the large-result threshold and the shared
    // native fallback. A reused immutable value must survive its first read.
    for (const size of [4095, 4096, 4097]) {
        const result = await invoke('benchprobe.bytes', { size });
        check(result instanceof Uint8Array, true);
        check(result.length, size);
        check(result.every(x => x === 37), true);
    }
    const retained = await invoke('benchprobe.retained');
    retained.fill(0);
    const next = await invoke('benchprobe.retained');
    check(next.length, 4096);
    check(next.every(x => x === 51), true);
    const additions = await compare({
        proxy: add(module.benchAdd),
        extension: add((a, b) => invoke('benchprobe.add', { a, b })),
        queue: add((a, b) => invoke('benchprobe.job', { a, b })),
        event: add(async (a, b) => {
            const events = [];
            await invoke('benchprobe.event', { a, b }, { onMessage: x => events.push(x) });
            check(events.length, 1);
            return events[0];
        }),
    });
    const traces = [];
    for (let iteration = 0; iteration < 21; ++iteration) {
        // Capture the id in each continuation, independent of completion order.
        await Promise.all(['job', 'add', 'job', 'add'].map(async (path, slot) => {
            const id = iteration * 4 + slot + 1;
            const begin = performance.now();
            const reply = await invoke('benchprobe.' + path, { a: id, b: 2, id });
            const totalUs = (performance.now() - begin) * 1000;
            check(reply.id, id);
            check(reply.result, id + 2);
            const residualUs = totalUs - reply.entryUs - reply.dispatchUs - reply.bodyUs;
            if (!Number.isFinite(residualUs)) throw Error('Missing stage');
            traces.push({ path, ...reply, totalUs, residualUs });
        }));
    }
    const size = 1048576;
    const bytes = new Uint8Array(size).fill(17);
    const buffer = await module.allocBuffer(size);
    try {
        await module.writeBuffer(buffer, bytes);
        const sum = async () => check(await module.benchSum(buffer, size), size * 17);
        const buffers = await compare({
            resend: { count: 16, async task() { await module.writeBuffer(buffer, bytes); await sum(); } },
            reuse: { count: 16, task: sum },
            queue: { count: 16, async task() { check(await runNative('benchprobe.sum', bytes), size * 17); } },
        });
        const inputs = Array.from({ length: 32 }, (_, i) => new Uint8Array(64).fill(i));
        const groups = await compare({
            serial: { count: 8, async task() {
                for (const [i, item] of inputs.entries()) check(await runNative('benchprobe.sum', item), i * 64);
            } },
            batch: { count: 8, async task() {
                const results = await runNativeBatch('benchprobe.sum', inputs);
                check(results.length, inputs.length);
                results.forEach((result, i) => check(result, i * 64));
            } },
        });
        return { additions, buffers, groups, traces, small: await smallGroups(invoke) };
    } finally { await buffer.delete(); }
}
