// A short request enters the same FIFO as the long producer. Refill a
// slot only when both the reply and its last callback reached the page.
// No call already submitted to the host can be reordered or preempted.
const total = 65536;
const checkpoints = [40960, 49152, 57344];
export const drawCheckpoints = Object.freeze([8192, ...checkpoints]);
const profiles = [
    ['wide', 8192, 4], ['serial', 8192, 1], ['two', 4096, 2],
    ['small', 2048, 2], ['budget', 2048, 2],
].flatMap(profile => [1, 8].map(width => [...profile, width]));
const rounds = 12;
const now = () => performance.now();

// Estimate native production time only. Target 2 ms across both slots,
// using discrete sizes to avoid a small change on every reply.
function adjusted(current, cost) {
    if (current * cost > 1.25) return Math.max(1024, current / 2);
    if (current * cost < 0.5) return Math.min(8192, current * 2);
    return current;
}

export async function interleaveTrial(m, [name, initial, slots, width = 1], budget, onTransfer) {
    let size = initial;
    let cost;
    let seen = 0;
    let sent = 0;
    let high = 0;
    let native = 0;
    let blocks = 0;
    let error;
    let closed = false;
    const probes = [];
    const drains = [];
    const accept = value => {
        if (value !== seen || seen >= sent) error ??= Error('Wrong callback sequence');
        ++seen;
        if (seen === drains[0]?.end) drains.shift().resolve();
    };
    const emit = width === 1 ? m.benchTimedEmit : m.benchTimedEmit8;
    const visit = width === 1 ? accept : (a, b, c, d, e, f, g, h) => {
        accept(a); accept(b); accept(c); accept(d);
        accept(e); accept(f); accept(g); accept(h);
    };
    function probe() {
        const begin = now();
        const waiting = sent - seen;
        const input = probes.length;
        probes.push(m.benchAdd(input, 42).then(value => {
            if (value !== input + 42) error ??= Error('Mismatched probe');
            return { elapsed: now() - begin, waiting };
        }, cause => { error ??= cause; }));
    }
    async function produce() {
        while (sent < total && !closed) {
            const ticket = budget?.reserve();
            if (budget && !ticket) {
                await budget.wait();
                continue;
            }
            const offset = sent;
            // Align the draw experiment by submitted values, including when
            // the adaptive producer would otherwise jump past a checkpoint.
            const boundary = onTransfer ? drawCheckpoints[probes.length] ?? total : total;
            const n = Math.min(ticket?.size ?? size, boundary - sent);
            sent += n;
            ++blocks;
            high = Math.max(high, sent - seen);
            const drained = new Promise(resolve => { drains.push({ end: sent, resolve }); });
            const reply = emit(visit, offset, n);
            const next = onTransfer ? drawCheckpoints[probes.length] : checkpoints[probes.length - 1];
            if ((!onTransfer && blocks === slots) || sent >= next) probe();
            const [ns] = await Promise.all([reply, drained]);
            if (error) throw error;
            if (!Number.isFinite(ns) || ns < 0) throw Error('Invalid native clock');
            const ms = ns / 1e6;
            native += ms;
            budget?.observe(ticket, n, ms);
            if (name === 'budget') {
                cost = cost === undefined ? ms / n : 0.75 * cost + 0.25 * ms / n;
                size = adjusted(size, cost);
            }
        }
    }
    let timer;
    const deadline = new Promise((_, reject) => {
        timer = setTimeout(() => reject(Error('Interleave timeout')), 15000);
    });
    let result;
    let released;
    try {
        const start = now();
        const work = Promise.all(Array.from({ length: slots }, produce));
        await Promise.race([work, deadline]);
        const complete = now() - start;
        // Count frames here, before the probes and callback cleanup settle.
        onTransfer?.(start);
        const timings = await Promise.race([Promise.all(probes), deadline]);
        if (error) throw error;
        if (seen !== total || drains.length || timings.length !== 4) throw Error('Missing replies');
        result = { complete, native, blocks, high, timings };
    } finally {
        closed = true;
        budget?.close();
        try {
            released = await Promise.race([m.releaseCallback(visit), deadline]);
        } catch (cause) {
            // Keep the original measurement failure if cleanup also fails.
            error ??= cause;
        } finally {
            clearTimeout(timer);
        }
    }
    if (error) throw error;
    if (!released) throw Error('Callback not released');
    return result;
}

export async function interleave(m) {
    const rows = profiles.map(([name, , , width]) => ({ name, width, samples: [] }));
    for (let i = -2; i < rounds; ++i) {
        for (let j = 0; j < profiles.length; ++j) {
            const index = (i + j + profiles.length) % profiles.length;
            const result = await interleaveTrial(m, profiles[index]);
            if (i >= 0) rows[index].samples.push(result);
        }
    }
    return { total, rows };
}

export function checkInterleave(report) {
    if (report?.total !== total || report.rows.length !== profiles.length) throw Error('Missing interleave profiles');
    for (const [i, row] of report.rows.entries()) {
        const [name, initial, slots, width] = profiles[i];
        if (row.name !== name || row.width !== width || row.samples.length !== rounds) throw Error('Missing interleave trials');
        const max = slots * (name === 'budget' ? 8192 : initial);
        for (const { complete, native, blocks, high, timings } of row.samples) {
            if (!Number.isInteger(blocks) || blocks < total / 8192 || blocks > total / 1024 ||
                (name !== 'budget' && blocks !== total / initial) || !Number.isInteger(high) || high < initial * slots || high > max ||
                timings.length !== 4 || timings[0].waiting !== initial * slots ||
                timings.some(t => !Number.isInteger(t.waiting) || t.waiting < 1 || t.waiting > high) ||
                [complete, native, ...timings.map(t => t.elapsed)].some(t => !Number.isFinite(t) || t < 0)) {
                throw Error('Invalid interleave measurement');
            }
        }
    }
}
