import assert from 'node:assert/strict';
import test from 'node:test';
import { checkContention, compete, contention, stopPoint } from '../src/contention.mjs';
import { tracePort } from '../src/port-trace.mjs';

function fixture() {
    const held = new Set();
    const starts = [];
    const released = [];
    const emit = width => async (fn, start, count) => {
        held.add(fn);
        starts.push(start);
        const send = () => {
            for (let i = start; i < start + count; i += width) {
                if (width === 1) fn(i);
                else fn(i, i + 1, i + 2, i + 3, i + 4, i + 5, i + 6, i + 7);
            }
        };
        // Alternate callback-first and reply-first delivery.
        if (starts.length % 2) setImmediate(send);
        else queueMicrotask(send);
        return 1000;
    };
    return {
        held, starts, released, benchTimedEmit: emit(1), benchTimedEmit8: emit(8),
        benchAdd: async (a, b) => a + b,
        releaseCallback: async fn => {
            released.push(fn);
            return held.delete(fn);
        },
    };
}

test('rotates the first producer, drains each burst and releases every callback once', async () => {
    const m = fixture();
    const sample = await compete(m, [4096, 1, 1], 1, false);
    assert.deepEqual(m.starts, [8192, 16384, 24576, 0, 12288, 20480, 28672, 4096]);
    assert.equal(sample.maxNative, 0.001);
    assert.equal(sample.high, 4096);
    assert.equal(m.held.size, 0);
    assert.equal(new Set(m.released).size, 4);
    assert.equal(m.released.length, 4);
});

test('one producer stops within an eight-value callback while three continue', async () => {
    const m = fixture();
    const s = await compete(m, [2048, 4, 8], 2, true);
    assert.equal(s.victim, 0);
    assert.equal(s.rest, 2048 - stopPoint(2));
    assert.ok(s.rest % 8);
    assert.deepEqual(m.starts.filter(i => i < 8192), [0]);
    assert.equal(m.starts.length, 13);
    assert.equal(m.held.size, 0);
    assert.equal(m.released.length, 4);
});

test('a sequence error or native rejection still releases all submitted producers', async () => {
    for (const reject of [true, false]) {
        const m = fixture();
        m.benchTimedEmit = async (fn, start, count) => {
            m.held.add(fn);
            if (reject) throw Error('Native failed');
            for (let i = 0; i < count; ++i) fn(start + i + 1);
            return 1;
        };
        await assert.rejects(compete(m, [4096, 2, 1], 0, false), reject ? /Native failed/ : /sequence/);
        assert.equal(m.held.size, 0);
        assert.equal(m.released.length, 2);
    }
});

test('checks all profiles, seed positions, timings and trial counts', async () => {
    const m = fixture();
    const report = await contention(m);
    checkContention(report);
    assert.equal(m.held.size, 0);
    const row = report.rows[0];
    assert.equal(new Set(row.stop.map(s => s.victim)).size, 4);
    assert.equal(new Set(row.stop.map(s => s.cutoff)).size, 12);
    row.stop[0].rest++;
    assert.throws(() => checkContention(report), /cancellation/);
    row.stop[0].rest--;
    row.full[3].maxNative = -1;
    assert.throws(() => checkContention(report), /Invalid burst/);
    row.full.pop();
    assert.throws(() => checkContention(report), /Missing trials/);
});

test('port tracing matches out-of-order IDs, keeps timing only and restores the original port', () => {
    const seen = [];
    const send = function (data) {
        assert.equal(this, port);
        if (data.endsWith('fail')) throw Error('Closed');
    };
    const receive = function (event) {
        assert.equal(this, port);
        seen.push(event.data);
    };
    const port = Object.assign(Object.create({ postMessage: send }), { onmessage: receive });
    let time = 0;
    const finish = tracePort(port, 6, () => ++time);
    let trace;
    try {
        port.postMessage('8|m|secret["events",0]');
        port.postMessage('9|m|secret["call","benchTimedEmit8"]');
        port.onmessage({ data: '9|private' });
        port.onmessage({ data: '8|payload' });
        port.postMessage('10|m|secret["events",0]');
        assert.throws(() => port.postMessage('11|m|secretfail'), /Closed/);
        port.onmessage({ data: '11|ignored' });
    } finally {
        trace = finish();
    }
    assert.deepEqual(seen, ['9|private', '8|payload', '11|ignored']);
    assert.deepEqual(trace.rows, [[9, 2, 4000, 5000, 6000, 0], [8, 1, 2000, 3000, 7000, 9000]]);
    assert.doesNotMatch(JSON.stringify(trace), /secret|private|payload/);
    assert.equal(port.onmessage, receive);
    assert.equal(port.postMessage, send);
    assert.ok(!Object.hasOwn(port, 'postMessage'));
});

test('records poll framing, parsing and dispatch separately without retaining callback values', async () => {
    let time = 0;
    const parse = JSON.parse;
    const port = { postMessage() {}, onmessage() {} };
    const finish = tracePort(port, 3, () => ++time);
    let trace;
    try {
        port.postMessage('7|m|abc["events",0,[],["numbers"]]');
        const text = '[0,[["numbers",2,[111,222,333]]]]';
        port.onmessage({ data: '7|' + text });
        await Promise.resolve();
        assert.deepEqual(JSON.parse('[1,2]', (_, v) => v), [1, 2]);
        assert.equal(JSON.parse(text)[1][0][2].length, 3);
        port.postMessage('8|m|abc["events",0,[],[]]');
    } finally {
        trace = finish();
    }
    assert.equal(JSON.parse, parse);
    assert.deepEqual(trace.decoding, [[7, 33, 5000, 6000, 7000, 1, 1, 3]]);
    assert.deepEqual(trace.rows, [[7, 1, 2000, 3000, 4000, 8000]]);
});
