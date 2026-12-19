import test from 'node:test';
import assert from 'node:assert/strict';
import { recorder, requestSpans, spanMetrics, nativeStages } from '../src/spans.mjs';
import { hostUsage, observerCost } from '../src/observer.mjs';
import { javascript } from '../src/measure.mjs';

test('reverse completion and overlapping children exclude their union exactly once', async () => {
    let t = 0;
    const { call, report } = recorder(() => t);
    let a, b;
    const parent = call('group', id => {
        t = 1;
        const first = call('one', () => new Promise(resolve => { a = resolve; }), id);
        t = 2;
        const second = call('two', () => new Promise(resolve => { b = resolve; }), id);
        return Promise.all([first, second]);
    });
    assert.throws(report, /Pending/);
    t = 4;
    b(2);
    await Promise.resolve();
    t = 6;
    a(1);
    await Promise.resolve();
    t = 8;
    assert.deepEqual(await parent, [1, 2]);
    const [root, first, second] = report();
    assert.equal(root.inclusive, 8);
    assert.equal(root.own, 3);
    assert.equal(first.end, 6);
    assert.equal(second.end, 4);
    assert.equal(second.pending, 2);
    assert.throws(() => call('late', () => {}, root.id), /closed/);
});

test('a cancellation and a synchronous throw preserve delivery and redact details', async () => {
    const { call, report } = recorder();
    const reason = Object.assign(Error('private'), { name: 'AbortError' });
    await assert.rejects(call('work', () => Promise.reject(reason)), e => e === reason);
    assert.throws(() => call('fail', () => { throw Error('private'); }), /private/);
    const rows = report();
    assert.deepEqual(rows.map(r => [r.outcome, r.async]), [['cancelled', true], ['error', false]]);
    assert.equal(rows[0].reason, 'abort');
    assert.ok(!JSON.stringify(rows).includes('private'));
});

test('a detached child invalidates exclusive time', async () => {
    let time = 0;
    const { call, report } = recorder(() => time++);
    let pending;
    call('outer', id => { pending = call('inner', async () => 42, id); });
    await pending;
    assert.throws(report, /outlived/);
});

test('the local binding keeps a synchronous callback and its direct reentry', async () => {
    const { rows, single } = await requestSpans(javascript, false, { runtime: 'test' });
    const callback = rows.find(row => row.kind === 'callback');
    assert.equal(rows[callback.parent - 1].kind, 'reentry');
    assert.equal(rows.find(row => row.parent === callback.id).kind, 'add');
    assert.equal(rows.filter(row => row.outcome === 'error').length, 1);
    assert.equal(single.count, 128);
    assert.ok(single.p50 <= single.p95 && single.p95 <= single.p99);
});

test('overlap, failed deliveries and cancellation stay in the wall-time denominator', async () => {
    let t = 0;
    const { call, report } = recorder(() => t);
    let release;
    const first = call('job', () => new Promise(resolve => { release = resolve; }), null, 512);
    t = 1;
    assert.throws(() => call('job', () => { throw Error('failure'); }, null, 1000));
    t = 2;
    await assert.rejects(call('job', async () => { throw new DOMException('', 'AbortError'); }, null, 64));
    t = 3;
    call('job', () => { t = 6; }, null, 488);
    t = 10;
    release();
    await first;
    const { job } = spanMetrics(report());
    assert.equal(job.elapsed, 10);
    assert.equal(job.maxPending, 1);
    assert.equal(job.count, 4);
    assert.equal(job.callsPerSecond, 200);
    assert.equal(job.successfulBytes, 1000);
    assert.equal(job.bytesPerSecond, 100000);
    assert.equal(job.cancelRate, .25);
    assert.equal(job.errorRate, .25);
    assert.equal(job.inclusive.p99, null);
    assert.equal(job.submit.p95, 3);
    assert.equal(job.settle.p95, 10);
});

test('timer resolution cannot manufacture throughput or asynchronous wait', () => {
    const { call, report } = recorder(() => 4);
    call('direct', () => 42);
    const { direct } = spanMetrics(report());
    assert.equal(direct.callsPerSecond, null);
    assert.equal(direct.bytesPerSecond, null);
    assert.equal(direct.settle, null);
    assert.equal(direct.inclusive.belowResolution, 1);
});

test('clock offsets retain signed residuals and reject wrong reply identities', () => {
    const row = { id: 7, start: 2, inclusive: 5 };
    const reply = { id: 7, result: 42, startMs: 102, entryUs: 125, dispatchUs: 375, bodyUs: 500 };
    const range = { offset: 100.25, uncertainty: .5 };
    const parts = nativeStages(row, reply, range);
    assert.equal(parts.remaining, 4);
    assert.equal(parts.outbound, -.25);
    assert.equal(parts.inbound, 4.25);
    assert.equal(parts.resolved, false);
    assert.throws(() => nativeStages(row, { ...reply, id: 4 }, range), /Invalid/);
    assert.throws(() => nativeStages(row, { ...reply, startMs: 1030 }, range), /outside/);
});

test('a full trace brackets the calls and identifies the measured runtime', async () => {
    const { clocks, environment } = await requestSpans(javascript, false, { thread: 'node-main' });
    assert.equal(environment.abi, 'js');
    assert.equal(clocks.before.length, 16);
    assert.equal(clocks.after.length, 16);
    assert.ok(Math.abs(clocks.offset) <= clocks.uncertainty);
});

test('queue observations and cancellation stay separate from JS pending counts', async () => {
    const invoke = async (name, { id }, { signal } = {}) => {
        signal?.throwIfAborted();
        const worker = name === 'benchprobe.job';
        return { id, result: 42, startMs: performance.now(), entryUs: 0, dispatchUs: 0, bodyUs: 0,
            entryThread: 1, thread: worker ? 2 : 1, waiting: worker ? 3 : 0 };
    };
    const { rows, metrics } = await requestSpans(javascript, false, {}, invoke);
    assert.equal(metrics.preflight.cancelRate, 1);
    const job = rows.find(row => row.kind === 'job');
    assert.equal(job.nativeWaiting, 3);
    assert.equal(job.thread, 2);
    assert.equal(job.entryThread, 1);
    assert.equal(rows.filter(row => row.native).length, 8);
});

test('host process counters exclude missing gauges and allow the allocator to release memory', async () => {
    const before = { userUs: 5, systemUs: 10, peakBytes: 1024, reservedBytes: 0,
        residentBytes: null, allocatorInUseBytes: 128 };
    const after = { ...before, userUs: 11, systemUs: 15, allocatorInUseBytes: 64 };
    const sequence = [];
    const sample = async name => {
        sequence.push(name);
        return sequence.length === 1 ? before : after;
    };
    const result = await hostUsage(sample, () => ({ done: sequence.push('work') }));
    assert.deepEqual(sequence, ['benchprobe.usage', 'work', 'benchprobe.usage']);
    assert.deepEqual(result, { done: 2, host: { before, after, userUs: 6, systemUs: 5 } });
    for (const invalid of [{ userUs: 0 }, { peakBytes: 1 }, { systemUs: NaN }, { residentBytes: -1 }]) {
        const samples = [before, { ...after, ...invalid }];
        await assert.rejects(hostUsage(() => samples.shift(), () => ({})), /counter/);
    }
});

test('recorder A/B keeps individual timings out of loops, with equal work in each arm', async () => {
    let t = 0;
    const local = await observerCost(javascript, false, null, { now: () => t++ });
    assert.equal(local.singles.raw.length, 128);
    assert.ok(local.singles.raw.every(n => n === 1));
    assert.ok(local.singles.recorded.every(n => n === 4));
    assert.equal(local.rounds.length, 16);
    assert.deepEqual(local.rounds.slice(0, 4).map(r => r.arm), ['raw', 'recorded', 'recorded', 'raw']);
    assert.ok(local.rounds.every(r => r.kind === 'direct' && r.calls === r.count));
    let groups = 0;
    const remote = { benchAdd: async (a, b) => a + b };
    const report = await observerCost(remote, true, async (name, { items }) => {
        ++groups;
        assert.equal(name, 'benchprobe.addFlat');
        return Array.from({ length: 8 }, (_, i) => items[i * 2] + items[i * 2 + 1]);
    }, { now: () => t++ });
    assert.equal(groups, 80);
    assert.equal(report.rounds.length, 48);
    assert.ok(report.rounds.every(r => r.count === 32 && r.calls === (r.kind === 'batch' ? 4 : 32)));
    await assert.rejects(observerCost(remote, true, async () => []), /Incorrect observer result/);
    await assert.rejects(observerCost(javascript, true), /Incorrect observer result/);
});

test('long remote blocks preserve eight-wide requests, 128 individual samples and group order', async () => {
    let t = 0, groups = 0;
    const { singles, rounds } = await observerCost({ benchAdd: async (a, b) => a + b }, true, async (_, { items }) => {
        assert.equal(items.length, 16);
        assert.equal(items[0], groups++ % 64 * 8);
        return Array.from({ length: 8 }, (_, i) => items[i * 2] + items[i * 2 + 1]);
    }, { now: () => t++, longBlocks: true });
    assert.equal(groups, 20 * 64);
    assert.equal(singles.raw.length, 128);
    assert.equal(singles.recorded.length, 128);
    assert.equal(rounds.length, 48);
    assert.ok(rounds.every(r => r.count === 512 && r.calls === (r.kind === 'batch' ? 64 : 512)));
    assert.deepEqual(rounds.filter(r => r.round === 1 && r.kind === 'batch').map(r => r.arm), ['recorded', 'raw']);
});

test('both observer arms have the same layout and frame boundaries outside the timer', async () => {
    let t = 0;
    const layout = async (round, kind) => {
        const start = t++, laidOut = t++;
        return async () => ({ round, kind, start, laidOut, next: t++ });
    };
    const { rounds } = await observerCost(javascript, false, null, { now: () => t++, layout });
    assert.equal(rounds.length, 16);
    for (const { round, kind, start, end, frame } of rounds) {
        assert.deepEqual(frame, { round, kind, start: start - 2, laidOut: start - 1, next: end + 1 });
    }
});

test('a failing block still releases its layout', async () => {
    let released = false, calls = 0;
    const module = { benchAdd: (a, b) => ++calls <= 16 ? a + b : NaN };
    await assert.rejects(observerCost(module, false, null, {
        layout: async () => () => { released = true; },
    }), /Incorrect observer/);
    assert.equal(released, true);
});

test('buffer spans count independent copies and reject aliasing in either direction', async () => {
    const { bufferBytes, metrics } = await requestSpans(javascript, false, {});
    assert.deepEqual(bufferBytes, { allocated: 1024, copiedIn: 1024, copiedOut: 1024, scanned: 1024 });
    assert.equal(metrics.read.outcomes.ok, 1);
    for (const patch of [
        { writeBuffer(buffer, bytes) { buffer.bytes = bytes; } },
        { readBuffer: buffer => buffer.bytes },
        { readBuffer: buffer => buffer.bytes.slice(1) },
    ]) {
        let released = 0;
        const module = { ...javascript, ...patch, allocBuffer: n => ({
            bytes: new Uint8Array(n), delete() { ++released; },
        }) };
        await assert.rejects(requestSpans(module, false, {}), /Unexpected traced result/);
        assert.equal(released, 1);
    }
});


test('opt-in Hermes counters are cumulative while live heap can shrink', async () => {
    const usage = () => ({ userUs: 1, systemUs: 2, peakBytes: 42, residentBytes: 24,
        reservedBytes: 0, allocatorInUseBytes: null });
    const start = { hermes_numCollections: 4, hermes_totalAllocatedBytes: 500, hermes_allocatedBytes: 200 };
    const end = { hermes_numCollections: 6, hermes_totalAllocatedBytes: 800, hermes_allocatedBytes: 120 };
    const afterGC = { ...end, hermes_numCollections: 7, hermes_allocatedBytes: 90 };
    const sample = (second, last = afterGC) => {
        const queue = [{ ...start, hermes_numCollections: 3 }, start, second, last];
        return hostUsage(usage, () => ({}), collect => {
            assert.equal(collect, queue.length % 2 === 1);
            return JSON.stringify(queue.shift());
        });
    };
    assert.deepEqual((await sample(end)).host.hermes, { start, end, gcCount: 2, allocated: 300,
        afterGC, retainedDelta: -110 });
    await assert.rejects(sample(end, end), /checkpoint/);
    await assert.rejects(sample(end, { ...afterGC, hermes_totalAllocatedBytes: 700 }), /checkpoint/);
    await assert.rejects(sample(end, null), /counter/);
    for (const invalid of [{}, { ...end, hermes_numCollections: 3 }, { ...end, hermes_totalAllocatedBytes: 100 }])
        await assert.rejects(sample(invalid), /counter/);
});
