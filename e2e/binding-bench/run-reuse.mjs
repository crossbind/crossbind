import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { summary } from './src/measure.mjs';
import { bindBufferReader, bindBufferWriter } from '@crossbind/extension-cpp/src/bufferOutput.js';

const target = process.argv[2];
const load = createRequire(import.meta.url);
assert.ok(['native', 'wasm'].includes(target));
const m = target === 'native'
    ? load('./dist/reuse/crossbind-binding-bench.native.cjs').sync()
    : await load('./dist/reuse/crossbind-binding-bench-wasm-wasm32-st-release.node.js')();

const readInto = bindBufferReader(m);
const writeFrom = bindBufferWriter(m);

function contract() {
    const source = m.allocBuffer(4);
    const storage = new Uint8Array(8).fill(91);
    const expected = Uint8Array.of(91, 91, 1, 2, 3, 4, 91, 91);
    const dest = storage.subarray(2, 6);
    const growth = {};
    try {
        assert.equal(m.benchHasStorage(source), true);
        m.writeBuffer(source, Uint8Array.of(1, 2, 3, 4));
        for (const view of [dest, new Uint16Array(storage.buffer, 2, 2),
            new DataView(storage.buffer, 2, 4), Buffer.from(storage.buffer, 2, 4)]) {
            storage.set(expected);
            m.writeBuffer(source, new Uint8Array(4));
            assert.equal(writeFrom(source, view), 4);
            assert.deepEqual(storage, expected);
            storage.fill(91);
            assert.equal(readInto(source, view), 4);
            assert.deepEqual(storage, expected);
        }
        assert.equal(readInto(source, storage.subarray(8)), 0);
        assert.throws(() => readInto(source, storage), /out of bounds/);
        assert.equal(writeFrom(source, storage.subarray(8)), 0);
        assert.throws(() => writeFrom(source, storage), /out of bounds/);
        assert.throws(() => m.__crossbindWriteBufferFrom(source, storage.buffer, 7, 4));
        assert.throws(() => m.__crossbindWriteBufferFrom(source, storage.buffer, -1, 4));
        assert.throws(() => m.__crossbindWriteBufferFrom(source, storage.buffer, 0, -1));
        assert.deepEqual(m.readBuffer(source, 4), expected.subarray(2, 6));
        const slots = m.allocPointer(1);
        try {
            assert.throws(() => writeFrom(slots, dest), /owned buffer/);
            assert.throws(() => readInto(slots, dest), /owned buffer/);
        } finally { slots.delete(); }
        assert.throws(() => m.__crossbindReadBufferInto(source, storage.buffer, 7, 4));
        assert.throws(() => m.__crossbindReadBufferInto(source, storage.buffer, -1, 4));
        assert.deepEqual(storage, expected);
        dest.fill(0);
        assert.equal(m.benchSum(source, 4), 10);
        const loan = new WebAssembly.Memory({ initial: 1, maximum: 2 });
        const expired = new Uint8Array(loan.buffer, 1, 4);
        loan.grow(1);
        assert.throws(() => readInto(source, expired), TypeError);
        assert.throws(() => writeFrom(source, expired), TypeError);
        const current = new Uint8Array(loan.buffer, 1, 4);
        readInto(source, current);
        assert.deepEqual(current, Uint8Array.of(1, 2, 3, 4));
        if (target === 'wasm') {
            // An iframe's Wasm can receive views from its parent page.
            const other = runInNewContext('new Uint8Array(8)');
            assert.equal(other.buffer instanceof ArrayBuffer, false);
            other.set(expected);
            const view = other.subarray(2, 6);
            Object.defineProperties(other.buffer, { byteLength: { value: 0 }, resizable: { value: true } });
            assert.equal(writeFrom(source, view), 4);
            other.fill(91);
            assert.equal(readInto(source, view), 4);
            assert.deepEqual([...other], [...expected]);
            const variable = new ArrayBuffer(4, { maxByteLength: 16 });
            Object.defineProperty(variable, 'resizable', { value: false });
            const detached = new ArrayBuffer(4);
            structuredClone(detached, { transfer: [detached] });
            for (const invalid of [variable, detached, new SharedArrayBuffer(4), Object.create(ArrayBuffer.prototype)]) {
                assert.throws(() => m.__crossbindWriteBufferFrom(source, invalid, 0, 4));
                assert.throws(() => m.__crossbindReadBufferInto(source, invalid, 0, 4));
            }
            assert.deepEqual(m.readBuffer(source, 4), expected.subarray(2, 6));
            growth.before = m.benchHeapBytes();
            assert.ok(growth.before > 0 && growth.before <= 134217728);
            const large = m.allocBuffer(growth.before + 65536);
            try {
                growth.after = m.benchHeapBytes();
                assert.ok(growth.after > growth.before);
                writeFrom(source, current);
                current.fill(0);
                readInto(source, dest);
                assert.deepEqual(storage, expected);
            } finally { large.delete(); }
        }
    } finally { source.delete(); }
    assert.throws(() => readInto(source, dest));
    assert.throws(() => writeFrom(source, dest));
    return growth;
}

function measure(size) {
    const source = m.allocBuffer(size);
    const storage = new Uint8Array(size + 2).fill(91);
    const dest = storage.subarray(1, size + 1);
    const batch = Math.min(1024, Math.ceil(8388608 / size));
    const methods = {
        fresh: () => m.readBuffer(source, size),
        copy: () => { dest.set(m.readBuffer(source, size)); return dest; },
        reuse: () => { readInto(source, dest); return dest; },
    };
    const names = Object.keys(methods);
    const samples = Object.fromEntries(names.map(k => [k, []]));
    try {
        m.writeBuffer(source, new Uint8Array(size).fill(37));
        for (let round = 0; round < 24; ++round) {
            for (let j = 0; j < names.length; ++j) {
                const key = names[(round + j) % names.length];
                const read = methods[key];
                dest.fill(0);
                let result;
                const start = performance.now();
                for (let i = 0; i < batch; ++i) result = read();
                const us = (performance.now() - start) * 1000 / batch;
                if (round >= 3) samples[key].push(us);
                assert.equal(result.length, size);
                assert.equal(result[0], 37);
                assert.equal(result[size - 1], 37);
                assert.equal(storage[0], 91);
                assert.equal(storage[size + 1], 91);
                result[0] = 0;
            }
        }
        assert.equal(m.benchSum(source, size), 37 * size);
        return { size, batch, us: Object.fromEntries(names.map(key => [key, summary(samples[key])])) };
    } finally { source.delete(); }
}

const growth = contract();
const rows = [64, 1024, 16384, 65536, 1048576, 4194304, 8388608].map(measure);
console.log(JSON.stringify({ target, growth, rows }));
