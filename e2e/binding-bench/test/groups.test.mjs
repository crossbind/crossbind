import assert from 'node:assert/strict';
import test from 'node:test';
import { smallGroups } from '../src/groups.mjs';

function transport(counts, corrupt) {
    return async (name, { a, b, items }, { signal } = {}) => {
        if (signal?.aborted) throw signal.reason;
        if (name === 'benchprobe.add') {
            counts.single++;
            return a + b;
        }
        assert.ok(['benchprobe.addFlat', 'benchprobe.addMany'].includes(name));
        const flat = name === 'benchprobe.addFlat';
        const width = items.length / (flat ? 2 : 1);
        if (!Number.isInteger(width) || width < 1 || width > 8) throw Error('bench group size');
        const pairs = flat ? Array.from({ length: width }, (_, i) => ({ a: items[i * 2], b: items[i * 2 + 1] })) : items;
        if (pairs.some(item => Object.values(item).some(n => !Number.isInteger(n) || Math.abs(n) > 1000000))) {
            throw Error('bench integer');
        }
        if (flat) counts.flat++;
        else counts.objects++;
        const results = pairs.map(item => item.a + item.b);
        return corrupt ? corrupt(results) : results;
    };
}

test('records only measured rounds and accounts for every application message', async () => {
    const counts = { single: 0, flat: 0, objects: 0 };
    const rows = await smallGroups(transport(counts), { count: 8, rounds: 2 });
    assert.equal(rows.length, 16);
    assert.equal(new Set(rows.map(row => row.mode + row.width)).size, 16);
    assert.deepEqual(counts, { single: 3 * 2 * 4 * 8, flat: 3 * 15, objects: 3 * 15 });
    for (const row of rows) {
        assert.equal(row.samples.length, 2);
        assert.equal(row.calls, ['flat', 'objects'].includes(row.mode) ? 8 / row.width : 8);
    }
});

test('refuses invalid group sizes, partial replies and reordered results', async () => {
    for (const opts of [{ count: 0 }, { count: 12 }, { count: 8193 }, { rounds: 0 }, { rounds: 101 }]) {
        await assert.rejects(smallGroups(null, opts), RangeError);
    }
    const opts = { count: 8, rounds: 1 };
    await assert.rejects(smallGroups(transport({}, rows => rows.slice(1)), opts), /Wrong group length/);
    await assert.rejects(smallGroups(transport({}, rows => rows.reverse()), opts), /Wrong group result/);
});
