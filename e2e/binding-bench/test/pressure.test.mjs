import assert from 'node:assert/strict';
import test from 'node:test';
import { checkPressure, pagePressure } from '../src/pressure.mjs';

function fixture() {
    const held = new Set();
    const emit = width => async (fn, start, count) => {
        held.add(fn);
        // A reply can arrive before the notifications.
        setImmediate(() => {
            for (let i = start; i < start + count; i += width) {
                if (width === 1) fn(i);
                else fn(i, i + 1, i + 2, i + 3, i + 4, i + 5, i + 6, i + 7);
            }
        });
    };
    return {
        held, benchEmit: emit(1), benchEmit8: emit(8),
        benchAdd: async (a, b) => a + b,
        releaseCallback: async fn => held.delete(fn),
    };
}

test('reports outstanding values, deliveries and the independent probe for each window', async () => {
    const m = fixture();
    const report = await pagePressure(m);
    checkPressure(report);
    assert.equal(m.held.size, 0);
    assert.deepEqual(report.rows.map(r => r.high.p50), [32768, 8192, 1024, 32768, 1024]);
    assert.ok(report.rows.every(r => r.atReply.p95 === 0));
    report.rows[0].add.samples.pop();
    assert.throws(() => checkPressure(report), /Bad sample/);
});

test('preserves early probe failures until the pending window finishes', async () => {
    const m = fixture();
    m.benchAdd = async () => { throw Error('probe rejected'); };
    await assert.rejects(pagePressure(m), /probe rejected/);
    assert.equal(m.held.size, 0);
});

test('rejects reordered values and releases the slot', async () => {
    const m = fixture();
    const emit = m.benchEmit;
    m.benchEmit = (fn, start, count) => emit(fn, start + 1, count);
    await assert.rejects(pagePressure(m), /Out of order/);
    assert.equal(m.held.size, 0);
});

test('aborting on the first value drains just the submitted window and releases every slot', async () => {
    const m = fixture();
    const report = await pagePressure(m, true);
    checkPressure(report, true);
    assert.equal(m.held.size, 0);
    const sizes = [1024, 2048, 4096, 8192, 32768];
    assert.deepEqual(report.rows.map(r => r.remaining.p50), sizes.flatMap(n => [n - 1, n - 1]));
    for (const row of report.rows) {
        assert.equal(row.high.p50, row.remaining.p50 + 1);
        assert.equal(row.drain.samples.length, 12);
    }
    report.rows[0].released.samples.pop();
    assert.throws(() => checkPressure(report, true), /Bad sample/);
});
