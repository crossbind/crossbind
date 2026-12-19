export const javascript = {
    benchClockMs: () => performance.now(),
    benchArch: () => 'js',
    benchNoop() {},
    benchAdd: (a, b) => a + b,
    benchEcho: text => text,
    benchFail() { throw Error('bench failure'); },
    benchCallback: (fn, a, b) => fn(a, b),
    BenchCounter: class {
        constructor(seed) { this.value = seed; }
        increment(step) { return this.value += step; }
        delete() {}
    },
    allocBuffer: n => ({ bytes: new Uint8Array(n), delete() {} }),
    writeBuffer: (buffer, data) => buffer.bytes.set(data),
    readBuffer: buffer => buffer.bytes.slice(),
    benchLength: buffer => buffer.bytes.length,
    benchSum({ bytes }) {
        let sum = 0;
        for (let i = 0; i < bytes.length; ++i) sum += bytes[i];
        return sum;
    },
    benchTimedSum(buffer, count, expected) {
        const before = clock();
        const value = this.benchSum(buffer, count);
        const after = clock();
        assert(value === expected, 'checksum');
        return (after - before) * 1000;
    },
    releaseCallback() {},
};

export function summary(samples) {
    const sorted = [...samples].sort((a, b) => a - b);
    if (!sorted.length || sorted.some(x => !Number.isFinite(x) || x < 0)) throw Error('Invalid timing');
    const at = p => sorted[Math.ceil(sorted.length * p) - 1];
    return { p50: at(0.5), p95: at(0.95), samples };
}

const clock = () => performance.now();
const promise = value => typeof value?.then === 'function';
const assert = (ok, name) => { if (!ok) throw Error('Unexpected result for ' + name); };

// A serial request per trace. Durations belong to one clock each. The residual
// includes dispatch, conversion and reply, plus timer jitter. Never clamp it.
async function trace(module, n, id, now) {
    const start = now();
    const bytes = new Uint8Array(n + 2).fill(9).subarray(1, n + 1);
    bytes.fill(17);
    const prepared = now();
    const allocation = module.allocBuffer(n);
    const buffer = promise(allocation) ? await allocation : allocation;
    const allocated = now();
    let written, sent, done, bodyUs;
    try {
        const write = module.writeBuffer(buffer, bytes);
        if (promise(write)) await write;
        written = now();
        const result = module.benchTimedSum(buffer, n, n * 17);
        sent = now();
        bodyUs = promise(result) ? await result : result;
        done = now();
        assert(Number.isFinite(bodyUs) && bodyUs >= 0, 'body duration');
    } finally {
        const release = buffer.delete();
        if (promise(release)) await release;
    }
    const end = now();
    const roundTripUs = (done - written) * 1000;
    return { id, bytes: n, prepareUs: (prepared - start) * 1000, allocateUs: (allocated - prepared) * 1000,
        writeUs: (written - allocated) * 1000, returnUs: (sent - written) * 1000, settleUs: (done - sent) * 1000,
        roundTripUs, bodyUs, residualUs: roundTripUs - bodyUs, releaseUs: (end - done) * 1000,
        totalUs: (end - start) * 1000 };
}

// Include the reply (4096), attachment (16384) and eager-frame (1 MiB)
// boundaries. Each trial owns its buffer. Do not put correctness scans inside timings.
export async function sweep(module, sizes = [
    0, 64, 1024, 4095, 4096, 4097, 16383, 16384, 16385, 65536,
    1048575, 1048576, 1048577, 4194304, 8388608,
]) {
    const results = [];
    for (const n of sizes) {
        if (!Number.isSafeInteger(n) || n < 0 || n > 8388608) throw RangeError('Invalid sweep size');
        const storage = new Uint8Array(n + 2).fill(9);
        const view = storage.subarray(1, n + 1);
        const buffer = await module.allocBuffer(n);
        try {
            // The caller may reuse the input once writeBuffer returns, even
            // when the remote acknowledgement has not arrived yet.
            view.fill(31);
            const queued = module.writeBuffer(buffer, view);
            view.fill(0);
            if (promise(queued)) await queued;
            assert(await module.benchSum(buffer, n) === n * 31, 'write snapshot');
            const writes = [], reads = [];
            for (let i = 0; i < 5; i++) {
                view.fill(17 + i);
                const begin = clock();
                const write = module.writeBuffer(buffer, view);
                if (promise(write)) await write;
                const sent = clock();
                const output = module.readBuffer(buffer, n);
                const bytes = promise(output) ? await output : output;
                const end = clock();
                assert(ArrayBuffer.isView(bytes) && bytes.byteLength === n, 'output length');
                for (let k = 0; k < n; k++) if (bytes[k] !== 17 + i) throw Error('Corrupt byte ' + k);
                if (n) bytes[0] = 0;
                assert(await module.benchSum(buffer, n) === n * (17 + i), 'read ownership');
                writes.push((sent - begin) * 1000);
                reads.push((end - sent) * 1000);
            }
            results.push({ bytes: n, writeUs: summary(writes), readUs: summary(reads) });
        } finally { await buffer.delete(); }
    }
    return results;
}

export async function run(target, init, {
    now = clock, remote = false, samples = 21, sizes = [64, 16384, 1048576], localBatch = 2048, minBatchMs = 0,
} = {}) {
    if (!sizes.every(n => Number.isSafeInteger(n) && n > 0 && n <= 16777216)) throw RangeError('Invalid size');
    const traces = [];
    const start = now();
    const boot = init();
    const module = await boot;
    const ready = now();
    const modes = {};
    const timings = {};
    const first = module.benchAdd(17, 25);
    const firstValue = promise(first) ? await first : first;
    const firstMs = now() - ready;
    assert(firstValue === 42 && promise(first) === remote, 'first add');
    async function measure(name, fn, expected, batch = remote ? 4 : localBatch, expectedAsync = remote) {
        const probe = fn(0);
        const asyncCall = promise(probe);
        modes[name] = asyncCall ? 'promise' : 'sync';
        assert(asyncCall === expectedAsync && (asyncCall ? await probe : probe) === expected(0), name);
        const durations = [];
        let count = 1;
        for (let i = -2; i < samples; ++i) {
            let result;
            const begin = now();
            if (asyncCall) {
                for (let j = 0; j < batch; j++) result = await fn(count++);
            } else {
                for (let j = 0; j < batch; j++) result = fn(count++);
            }
            const elapsed = now() - begin;
            assert(result === expected(count - 1), name);
            const limit = remote ? 128 : 65536;
            if (i < 0 && elapsed < minBatchMs && batch < limit) {
                batch = Math.min(batch * 4, limit);
                i = -3;
            } else if (i >= 0) durations.push(elapsed * 1000 / batch);
        }
        const stats = summary(durations);
        const callsPerSecond = stats.p50 ? 1e6 / stats.p50 : null;
        timings[name] = { batch, callsPerSecond, ...stats };
    }
    await measure('noop', () => module.benchNoop(), () => undefined);
    await measure('add', i => module.benchAdd(i, 2), i => i + 2);
    if (!remote) {
        await measure('promiseAdd', i => Promise.resolve(module.benchAdd(i, 2)), i => i + 2, localBatch, true);
    }
    const instance = new module.BenchCounter(7);
    modes.constructor = promise(instance) ? 'promise' : 'sync';
    assert(promise(instance) === remote, 'constructor');
    const counter = await instance;
    try {
        await measure('field', () => counter.value, () => 7);
        await measure('method', () => counter.increment(1), i => 8 + i);
        counter.value = 41;
        assert(await counter.value === 41 && await counter.increment(1) === 42, 'field assignment');
    } finally { await counter.delete(); }
    const text = 'İstanbul 🧭';
    await measure('utf8', () => module.benchEcho(text), () => text);
    if (!remote) {
        const add = (a, b) => a + b;
        try {
            await measure('callback', i => module.benchCallback(add, i, 2), i => i + 2);
        } finally { module.releaseCallback(add); }
        const reenter = (a, b) => module.benchAdd(a, b);
        try {
            await measure('reentry', i => module.benchCallback(reenter, i, 2), i => i + 2);
        } finally { module.releaseCallback(reenter); }
    }
    for (const n of sizes) {
        const bytes = new Uint8Array(n + 2).fill(9);
        const input = bytes.subarray(1, n + 1);
        input.fill(17);
        const buffer = await module.allocBuffer(n);
        try {
            const batch = remote ? 1 : Math.max(1, Math.min(128, Math.floor(1048576 / n)));
            await measure('write-' + n, () => module.writeBuffer(buffer, input), () => undefined, batch);
            await measure('length-' + n, () => module.benchLength(buffer, n), () => n);
            await measure('sum-' + n, () => module.benchSum(buffer, n), () => n * 17, batch);
        } finally { await buffer.delete(); }
    }
    for (const n of sizes) {
        for (let i = 0; i < samples; i++) traces.push(await trace(module, n, traces.length + 1, now));
    }
    let returned = false;
    try {
        const failed = module.benchFail();
        returned = true;
        await failed;
    } catch (error) {
        assert(String(error).includes('bench failure'), 'error message: ' + error);
        modes.error = returned ? 'rejection' : 'throw';
    }
    assert(modes.error === (remote ? 'rejection' : 'throw'), 'failure delivery');
    return { target, initMode: promise(boot) ? 'promise' : 'sync', initMs: ready - start,
        firstMs, modes, unit: 'us/call (batch mean)', traces, timings };
}
