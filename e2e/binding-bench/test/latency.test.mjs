import assert from 'node:assert/strict';
import test from 'node:test';
import { clientLatency, latency } from '../src/latency.mjs';

test('correlates out-of-order replies by id across rotated routes and widths', async () => {
    const seen = new Set();
    const pending = [];
    function call(a, b) {
        assert.equal(seen.has(a + b), false);
        seen.add(a + b);
        return new Promise(resolve => {
            pending.push(() => resolve(a + b));
            if (pending.length === 1) queueMicrotask(() => {
                while (pending.length) pending.pop()();
            });
        });
    }
    const report = await latency({ benchAdd: call }, (name, { a, b }) => {
        assert.ok(['benchprobe.add', 'benchprobe.job'].includes(name));
        return call(a, b);
    }, { count: 8, rounds: 2 });
    assert.equal(report.total, 216);
    assert.equal(seen.size, report.total);
    assert.deepEqual(report.batches.map(b => b.first), Array.from({ length: 27 }, (_, i) => 100000 + 8 * i));
    for (let i = 0; i < 3; i++) {
        const rows = report.batches.filter(b => b.round === i);
        assert.equal(new Set(rows.map(b => b.path + b.width)).size, 9);
        assert.equal(rows[0].path, ['proxy', 'extension', 'queue'][i]);
    }
});

test('refuses invalid workloads and stops on the first wrong reply', async () => {
    for (const opts of [{ count: 10 }, { widths: [] }, { widths: [0] }, { widths: [9] }, { rounds: 1000 }]) {
        await assert.rejects(latency(null, null, opts), RangeError);
    }
    await assert.rejects(latency({ benchAdd: () => 1 }, null), /Mismatched reply for 100000/);
});

test('isolates page-side calls for scalar and tagged inputs', async () => {
    const rows = await clientLatency({ count: 4, rounds: 3 });
    for (const key of ['noArgs', 'scalar', 'lookup', 'method', 'text', 'tagged', 'nested']) {
        assert.equal(rows[key].count, 4);
        assert.equal(rows[key].samples.length, 3);
    }
});
