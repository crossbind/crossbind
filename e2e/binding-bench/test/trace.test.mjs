import test from 'node:test';
import assert from 'node:assert/strict';
import { timeline } from '../run-trace.mjs';

const row = { id: 1, parent: null, start: 10, returned: 10, end: 13, kind: 'add', outcome: 'ok' };
const spans = (...rows) => ({ unit: 'ms', rows });
test('overlap gets separate lanes and a free lane can be reused', () => {
    const { traceEvents } = timeline(spans(row, { ...row, id: 2, parent: 1, start: 11, returned: 12 },
        { ...row, id: 3, start: 13, returned: 14, end: 15 }));
    const calls = traceEvents.filter(e => e.ph !== 'M');
    assert.deepEqual(calls.map(e => e.tid), [1, 1, 2, 2, 1, 1]);
    assert.deepEqual(calls.map(e => e.ts), [0, 0, 1000, 2000, 3000, 4000]);
    assert.equal(calls[0].ph, 'i');
    assert.equal(calls[1].dur, 3000);
    assert.equal(calls[2].args.parent, 1);
});

test('native events follow the native clock, even in reverse order', () => {
    const native = { startMs: 1000000, entry: 0.25, dispatch: 0.5, body: 0.125, resolved: false, uncertainty: 5 };
    const { traceEvents } = timeline(spans({ ...row, native, payload: 'private' },
        { ...row, id: 2, native: { ...native, startMs: native.startMs - 1 } }), true);
    const calls = traceEvents.filter(e => e.ph === 'X');
    assert.deepEqual(calls.map(e => e.ts), [0, 250, 750, 1000, 1250, 1750]);
    assert.equal(calls[0].args.id, 2);
    assert.equal(calls[0].args.resolved, false);
    assert.equal(JSON.stringify(traceEvents).includes('private'), false);
});

test('incomplete, orphaned and invalid requests cannot produce traces', () => {
    assert.throws(() => timeline(spans(row), true), /No requests/);
    assert.throws(() => timeline(spans(row, row)), /Invalid request/);
    assert.throws(() => timeline(spans({ ...row, parent: 7 })), /parent/);
    for (const end of [NaN, 9, undefined]) assert.throws(() => timeline(spans({ ...row, end })), /time/);
});
