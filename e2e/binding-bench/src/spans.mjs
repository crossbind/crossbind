import { clockRange } from './input-stages.mjs';

// One JS clock per report. IDs are scoped to the report, never inferred from
// completion order. A parent must await every child whose time it excludes.
export function recorder(now = () => performance.now()) {
    const rows = [];
    let active = 0;
    function call(kind, fn, parent = null, bytes = 0) {
        if (parent !== null && (!rows[parent - 1] || rows[parent - 1].end !== undefined))
            throw Error('Missing or closed parent');
        const row = { id: rows.length + 1, parent, kind, bytes, pending: active++ };
        rows.push(row);
        row.start = now();
        function finish(error, failed) {
            row.end = now();
            --active;
            row.outcome = !failed ? 'ok' : error?.name === 'AbortError' ? 'cancelled' : 'error';
            if (row.outcome === 'cancelled') row.reason = 'abort';
        }
        try {
            const value = fn(row.id);
            row.returned = now();
            row.async = typeof value?.then === 'function';
            if (!row.async) {
                finish();
                return value;
            }
            return Promise.resolve(value).then(result => {
                finish();
                return result;
            }, error => {
                finish(error, true);
                throw error;
            });
        } catch (error) {
            row.async = false;
            row.returned = now();
            finish(error, true);
            throw error;
        }
    }
    function report() {
        if (active) throw Error('Pending spans');
        const children = new Map();
        for (const row of rows) {
            if (!(row.start <= row.returned && row.returned <= row.end)) throw Error('Invalid clock');
            if (row.parent === null) continue;
            const owner = rows[row.parent - 1];
            if (row.start < owner.start || row.end > owner.end) throw Error('Child outlived parent');
            if (!children.has(owner.id)) children.set(owner.id, []);
            children.get(owner.id).push(row);
        }
        return rows.map(row => {
            let cursor = row.start, nested = 0;
            for (const child of children.get(row.id) ?? []) {
                nested += Math.max(0, child.end - Math.max(cursor, child.start));
                cursor = Math.max(cursor, child.end);
            }
            const inclusive = row.end - row.start;
            return { ...row, inclusive, own: inclusive - nested };
        });
    }
    return { call, report };
}

function distribution(samples) {
    if (!samples.length) return null;
    samples.sort((a, b) => a - b);
    const at = p => samples[Math.ceil(p * samples.length) - 1];
    return { p50: at(.5), p95: at(.95), p99: samples.length >= 100 ? at(.99) : null,
        belowResolution: samples.filter(x => x === 0).length };
}

// Throughput uses elapsed wall time, including overlap, gaps and failed
// attempts. Logical bytes are the payload size, not an estimate of copies.
export function spanMetrics(rows) {
    const groups = new Map();
    for (const row of rows) {
        if (!groups.has(row.kind)) groups.set(row.kind, []);
        groups.get(row.kind).push(row);
    }
    return Object.fromEntries([...groups].map(([kind, entries]) => {
        let start = Infinity, end = -Infinity, maxPending = 0, successfulBytes = 0;
        const outcomes = { ok: 0, cancelled: 0, error: 0 };
        for (const row of entries) {
            start = Math.min(start, row.start);
            end = Math.max(end, row.end);
            maxPending = Math.max(maxPending, row.pending);
            outcomes[row.outcome]++;
            if (row.outcome === 'ok') successfulBytes += row.bytes;
        }
        const count = entries.length;
        const elapsed = end - start;
        return [kind, {
            count, elapsed, outcomes, maxPending, successfulBytes,
            callsPerSecond: elapsed ? outcomes.ok * 1000 / elapsed : null,
            bytesPerSecond: elapsed ? successfulBytes * 1000 / elapsed : null,
            errorRate: outcomes.error / count, cancelRate: outcomes.cancelled / count,
            submit: distribution(entries.map(row => row.returned - row.start)),
            settle: distribution(entries.filter(row => row.async).map(row => row.end - row.returned)),
            inclusive: distribution(entries.map(row => row.inclusive)),
            own: distribution(entries.map(row => row.own)),
        }];
    }));
}

// Calibrate against the exact runtime under test. A reading must have
// happened inside the caller's request window. Preserve the raw intervals.
async function calibrate(module) {
    const samples = [];
    for (let i = 0; i < 16; ++i) {
        const start = performance.now();
        const timestamp = await module.benchClockMs();
        samples.push([start, timestamp, performance.now()]);
    }
    return samples;
}

export function nativeStages(row, reply, range) {
    const { id, result, startMs, entryUs, dispatchUs, bodyUs } = reply;
    if (id !== row.id || result !== 42 || !Number.isFinite(startMs) ||
        ![entryUs, dispatchUs, bodyUs].every(n => Number.isFinite(n) && n >= 0))
        throw Error('Invalid native reply');
    const entry = entryUs / 1000, dispatch = dispatchUs / 1000, body = bodyUs / 1000;
    const outbound = startMs - range.offset - row.start;
    const remaining = row.inclusive - entry - dispatch - body;
    const inbound = remaining - outbound;
    if (Math.min(outbound, inbound) < -range.uncertainty) throw Error('Native stage outside calibrated interval');
    return { entry, dispatch, body, remaining, outbound, inbound, uncertainty: range.uncertainty,
        resolved: Math.min(outbound, inbound) > range.uncertainty };
}

export async function requestSpans(module, remote, environment, invoke) {
    const { call, report } = recorder();
    const abi = await module.benchArch();
    const before = await calibrate(module);
    const replies = new Map();
    const check = (ok) => { if (!ok) throw Error('Unexpected traced result'); };
    const add = (i, parent) => call('add', () => module.benchAdd(i, 2), parent);
    check(await add(40) === 42);
    if (!remote) {
        let callback;
        try {
            const value = call('reentry', parent => {
                callback = (a, b) => call('callback', id => call('add', () => module.benchAdd(a, b), id), parent);
                return module.benchCallback(callback, 17, 25);
            });
            check(value === 42);
        } finally {
            if (callback) module.releaseCallback(callback);
        }
    }
    let failed = false;
    try { await call('exception', () => module.benchFail()); }
    catch (error) { failed = String(error).includes('bench failure'); }
    check(failed);
    const bytes = new Uint8Array(1026).fill(9).subarray(1, 1025).fill(17);
    const buffer = await call('allocate', () => module.allocBuffer(bytes.length), null, bytes.length);
    try {
        await call('write', () => module.writeBuffer(buffer, bytes), null, bytes.length);
        // Verify both snapshots. A borrowed source or a view onto the live
        // destination must not be counted as an independent copy.
        bytes.fill(0);
        const result = await call('read', () => module.readBuffer(buffer, bytes.length), null, bytes.length);
        check(ArrayBuffer.isView(result) && result.byteLength === bytes.length);
        const output = new Uint8Array(result.buffer, result.byteOffset, result.byteLength);
        check(output.every(x => x === 17));
        output.fill(0);
        check(await call('sum', () => module.benchSum(buffer, bytes.length), null, bytes.length) === 17408);
    } finally { await call('release', () => buffer.delete()); }
    await call('parallel', async id => {
        const values = await Promise.all(Array.from({ length: 8 }, (_, i) => add(i, id)));
        check(values.every((x, i) => x === i + 2));
    });
    for (let i = 0; i < 128; ++i) check(await call('single', () => module.benchAdd(i, 2)) === i + 2);
    if (invoke) {
        const controller = new AbortController();
        controller.abort();
        let cancelled = false;
        try {
            await call('preflight', id => invoke('benchprobe.job', { id, a: 1, b: 41 }, { signal: controller.signal }));
        } catch (error) { cancelled = error.name === 'AbortError'; }
        check(cancelled);
        await call('routes', parent => Promise.all(Array.from({ length: 8 }, (_, i) => {
            const kind = i % 2 ? 'job' : 'extension';
            return call(kind, id => {
                const name = kind === 'job' ? 'benchprobe.job' : 'benchprobe.add';
                return invoke(name, { id, a: i, b: 42 - i }).then(reply => {
                    check(reply.id === id && !replies.has(id));
                    replies.set(id, reply);
                });
            }, parent);
        })));
    }
    const after = await calibrate(module);
    // Conservative quantization allowance for the browsers in this fixture.
    // No assumption of symmetric transport or of a shared epoch.
    const tolerance = environment.thread === 'node-main' ? 0.001 : 1;
    const range = clockRange([...before, ...after], tolerance);
    const clocks = { before, after, tolerance, ...range };
    const rows = report();
    for (const [id, reply] of replies) {
        const row = rows[id - 1];
        row.execution = row.kind === 'job' ? 'job-worker' : 'extension';
        check(Number.isInteger(reply.waiting) && reply.waiting >= 0 &&
            Number.isInteger(reply.thread) && reply.thread > 0 && Number.isInteger(reply.entryThread) &&
            reply.entryThread > 0 && (reply.thread !== reply.entryThread) === (row.kind === 'job'));
        row.entryThread = reply.entryThread;
        row.thread = reply.thread;
        row.nativeWaiting = reply.waiting;
        row.native = nativeStages(row, reply, range);
        row.native.startMs = reply.startMs;
    }
    const singles = rows.filter(row => row.kind === 'single');
    check(singles.every(row => row.async === remote && row.outcome === 'ok'));
    const metrics = spanMetrics(rows);
    const single = { count: metrics.single.count, ...metrics.single.inclusive };
    // Count only bytes verified at the public buffer boundary. Transport,
    // serializer and engine-internal copies are not visible to this probe.
    const bufferBytes = {
        allocated: metrics.allocate.successfulBytes,
        copiedIn: metrics.write.successfulBytes,
        copiedOut: metrics.read.successfulBytes,
        scanned: metrics.sum.successfulBytes,
    };
    return { environment: { ...environment, abi }, clocks, unit: 'ms', rows, single, metrics, bufferBytes };
}
