import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { bindBufferReader, bindBufferWriter } from '@crossbind/extension-cpp/src/bufferOutput.js';
import { measurePairs } from './src/pairs.mjs';

const target = process.argv[2];
assert.ok(['native', 'wasm'].includes(target));
const load = createRequire(import.meta.url);
const m = target === 'native'
    ? load('./dist/reuse/crossbind-binding-bench.native.cjs').sync()
    : await load('./dist/reuse/crossbind-binding-bench-wasm-wasm32-st-release.node.js')();

const read = bindBufferReader(m);
const write = bindBufferWriter(m);
const grouped = m.benchAddPairs;

function checkBounds() {
    const input = m.allocBuffer(8);
    const output = m.allocBuffer(4);
    try {
        write(input, Int16Array.of(-32768, -32768, 32767, 32767));
        for (const count of [-1, 0, 4097]) assert.throws(() => grouped(input, output, count), /invalid add group/);
        assert.throws(() => grouped(input, input, 1), /invalid add group/);
        assert.throws(() => grouped(input, output, 2), /out of bounds/);
        assert.throws(() => grouped(output, input, 2), /out of bounds/);
        assert.equal(grouped(input, output, 1), undefined);
        const result = new Int32Array(1);
        read(output, result);
        assert.equal(result[0], -65536);
    } finally {
        input.delete();
        output.delete();
    }
    assert.throws(() => grouped(input, output, 1));
}

checkBounds();
const rows = measurePairs(m, () => performance.now());
console.log(JSON.stringify({ target, rows }));
