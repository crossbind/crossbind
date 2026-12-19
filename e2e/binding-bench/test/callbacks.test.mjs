import assert from 'node:assert/strict';
import test from 'node:test';
import { appContract, checkPageReport, checkTurn, pageCallbacks, syncCallbacks } from '../src/callbacks.mjs';

function fixture() {
    const held = new Set();
    const bursts = [];
    const emit = width => (fn, start, count) => {
        held.add(fn);
        for (let i = start; i < start + count; i += width) {
            fn(...Array.from({ length: width }, (_, j) => i + j));
        }
    };
    const timed = width => async (fn, start, count) => {
        held.add(fn);
        bursts.push([width, start, count]);
        const deliver = () => emit(width)(fn, start, count);
        if (bursts.length % 2) setImmediate(deliver);
        else deliver();
        return count * 5;
    };
    const m = {
        benchAdd: (i, j) => i + j,
        benchEmit: emit(1),
        benchEmit4: emit(4),
        benchEmit8: emit(8),
        benchVisit(fn, count) {
            held.add(fn);
            for (let i = 0; i < count; ++i) if (!fn(i, count)) return i + 1;
            return count;
        },
        benchTimedEmit: timed(1),
        benchTimedEmit4: timed(4),
        benchTimedEmit8: timed(8),
        releaseCallback: fn => held.delete(fn),
    };
    return { held, bursts, m };
}

test('a direct call holds the turn and wrapping its result only defers the continuation', async () => {
    const { m, held } = fixture();
    assert.deepEqual(await checkTurn(m, false), [3, 4, 5, 'return', 'before', 'inside', 'wrapped']);
    assert.equal(held.size, 0);
    await assert.rejects(checkTurn(m, true), /remote Promise/);
    m.benchAdd = async (i, j) => i + j;
    assert.deepEqual(await checkTurn(m, true), ['sent', 'before', 'reply']);
    await assert.rejects(checkTurn(m, false), /synchronous traversal/);
    assert.equal(held.size, 0);
});

test('visitor stop, reentry and exception checks precede the synchronous samples', () => {
    const { m, held } = fixture();
    const report = syncCallbacks(m, () => performance.now());
    for (const value of Object.values(report.ns)) assert.equal(value.samples.length, 25);
    assert.equal(held.size, 0);
});

test('rejects a reordered burst and releases its callback', () => {
    const { m, held } = fixture();
    const emit = m.benchEmit4;
    m.benchEmit4 = (fn, start, count) => emit(fn, start + 1, count);
    assert.throws(() => syncCallbacks(m, () => performance.now()), /Out of order/);
    assert.equal(held.size, 0);
});

function pageFixture() {
    const f = fixture();
    const { m } = f;
    const emit = m.benchEmit;
    const sent = [];
    m.benchAdd = async (i, j) => i + j;
    m.benchEmit = async (fn, start, n) => {
        sent.push([start, n]);
        emit(fn, start, n);
    };
    return { ...f, sent };
}

test('waits for replies and pushes in either order and cancels at the next burst', async () => {
    const { m, sent, held, bursts } = pageFixture();
    const result = await pageCallbacks(m, 8);
    assert.deepEqual(sent, [[0, 8]]);
    assert.equal(bursts.length, 90);
    for (const key of ['one', 'four', 'eight']) {
        assert.equal(result.nativeNs[key].p50, 5);
        const { first, reply, last, complete } = result.ms[key];
        assert.equal(first.samples.length, 24);
        for (const [i, t] of complete.samples.entries()) {
            assert.ok(first.samples[i] <= last.samples[i]);
            assert.equal(t, Math.max(last.samples[i], reply.samples[i]));
        }
    }
    assert.equal(held.size, 0);
});

test('the app runner rejects missing or inconsistent callback samples', async () => {
    const { m } = pageFixture();
    const report = await pageCallbacks(m);
    checkPageReport(report);
    const { complete } = report.ms.four;
    complete.p95 += 1;
    assert.throws(() => checkPageReport(report), /percentiles/);
    report.nativeNs.one.samples.pop();
    assert.throws(() => checkPageReport(report), /sample count/);
});

test('a failed request stops later groups and frees earlier callbacks', async () => {
    const { m, held, bursts } = pageFixture();
    m.benchTimedEmit4 = async () => {
        throw Error('request rejected');
    };
    await assert.rejects(pageCallbacks(m, 8), /request rejected/);
    assert.equal(bursts.length, 1);
    assert.equal(held.size, 0);
});

test('checks app delivery, asynchronous callback reentry and the order of events', async () => {
    const { m, held } = pageFixture();
    const emit = m.benchEmit;
    m.benchEmit = async (...args) => {
        await Promise.resolve();
        return emit(...args);
    };
    m.BenchCounter = class {
        constructor(seed) {
            return Promise.resolve({
                value: Promise.resolve(seed),
                increment: async step => seed + step,
                delete() {},
            });
        }
    };
    m.benchFail = async () => { throw Error('bench failure'); };
    const invoke = async (name, { a, b }, options) => {
        if (name === 'benchprobe.event') return options.onMessage(a + b);
        return a + b;
    };
    assert.deepEqual(await appContract(m, invoke), {
        add: 'promise', new: 'promise', field: 'promise', method: 'promise', error: 'rejection',
        callback: 'async notification', reentry: 'no sync return',
    });
    await assert.rejects(appContract(m, async () => 42), /event before completion/);
    await assert.rejects(appContract({ ...m, benchEmit: emit }, invoke), /synchronous notification/);
    assert.equal(held.size, 0);
});
