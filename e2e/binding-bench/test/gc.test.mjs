import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('../src/gc.js', import.meta.url), 'utf8');

function run(counts) {
    let bytes, freed = false;
    const context = {
        Module: {
            benchAdd: (a, b) => a + b,
            allocBuffer: () => ({ delete() { freed = true; } }),
            writeBuffer(_, input) { bytes = input; },
            readBuffer() { return bytes.slice(); },
        },
        __benchGC: () => ({ stats: 'GC stats:\n{"type":"hermes"}', hermes_numCollections: counts.shift() }),
    };
    runInNewContext(source, context);
    assert.ok(freed);
    return JSON.parse(context.__benchReport);
}

test('Hermes diagnostic has an idle control and labels forced collections', () => {
    const result = run([4, 4, 4, 7, 11]);
    assert.equal(result.readBytes, 8 * 1024 * 1024);
    assert.deepEqual(result.checkpoints.map(c => [c.stage, c.force]), [
        ['baseline', true], ['control', false], ['add', false], ['read', false], ['released', true],
    ]);
});

test('missing, fractional and decreasing counters cannot pass as zero collections', () => {
    for (const counts of [[], [3.5], [3, 2], [-1]]) assert.throws(() => run(counts), /Invalid GC counters/);
});
