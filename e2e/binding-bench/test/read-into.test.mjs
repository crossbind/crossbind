import assert from 'node:assert/strict';
import test from 'node:test';
import { bindBufferReader, bindBufferWriter, readBufferIntoAsync } from '@crossbind/extension-cpp/src/bufferOutput.js';

test('passes actual byte boundaries even when view properties are shadowed', () => {
    const storage = new ArrayBuffer(12);
    const input = new Uint16Array(storage, 2, 3);
    Object.defineProperties(input, {
        byteLength: { value: 12 }, byteOffset: { value: 0 }, buffer: { value: new ArrayBuffer(12) },
    });
    const module = { __crossbindReadBufferInto(source, buffer, start, length) {
        assert.equal(source, 7);
        assert.equal(buffer, storage);
        assert.deepEqual([start, length], [2, 6]);
        return length;
    } };
    assert.equal(bindBufferReader(module)(7, input), 6);
});

test('writes the true byte range and checks the synchronous byte count', () => {
    const storage = new ArrayBuffer(12);
    const view = new DataView(storage, 3, 5);
    Object.defineProperties(view, {
        byteLength: { value: 12 }, byteOffset: { value: 0 }, buffer: { value: new ArrayBuffer(12) },
    });
    const write = bindBufferWriter({ __crossbindWriteBufferFrom(handle, buffer, start, length) {
        assert.equal(handle, 4);
        assert.equal(buffer, storage);
        assert.deepEqual([start, length], [3, 5]);
        return length;
    } });
    assert.equal(write(4, view), 5);
    assert.throws(() => bindBufferWriter({ __crossbindWriteBufferFrom: () => 1 })(4, view), /incomplete/);
    assert.throws(() => bindBufferWriter({ get __crossbindWriteBufferFrom() { throw Error('Unexpected getter'); } }), /local buffer/);
});

test('refuses detached, resizable and shared views before entering the bridge', () => {
    const detached = new Uint8Array(8);
    structuredClone(detached.buffer, { transfer: [detached.buffer] });
    const module = { __crossbindReadBufferInto: assert.fail, __crossbindWriteBufferFrom: assert.fail };
    for (const value of [null, detached, new SharedArrayBuffer(8), new Uint8Array(new SharedArrayBuffer(8)),
        new Uint8Array(new ArrayBuffer(8, { maxByteLength: 32 }))]) {
        assert.throws(() => bindBufferReader(module)(7, value), TypeError);
        assert.throws(() => bindBufferWriter(module)(7, value), TypeError);
    }
});

test('refuses synthesized methods and accessors and preserves the loader wrapper', () => {
    const remote = new Proxy(function member() {}, { get() { assert.fail('Remote property read'); } });
    assert.throws(() => bindBufferReader(remote), /local buffer/);
    assert.throws(() => bindBufferWriter(remote), /local buffer/);
    assert.throws(() => bindBufferReader({
        get __crossbindReadBufferInto() { throw Error('Unexpected getter'); },
    }), /local buffer/);
    const local = new Proxy({ __crossbindReadBufferInto() { assert.fail('Unwrapped call'); } }, {
        get() { return () => { throw Error('decoded failure'); }; },
    });
    assert.throws(() => bindBufferReader(local)({}, new Uint8Array(4)), /decoded failure/);
    const incomplete = bindBufferReader({ __crossbindReadBufferInto: () => 1 });
    assert.throws(() => incomplete({}, new Uint8Array(2)), /incomplete/);
});

test('only sends a handle and length and writes exactly the requested byte range', async () => {
    const source = {};
    const storage = new Uint8Array(6).fill(91);
    const target = new DataView(storage.buffer, 1, 4);
    const result = new Uint8Array([0, 1, 2, 3, 4, 5]).subarray(1, 5);
    const module = { async readBuffer(...args) {
        assert.equal(args.length, 2);
        assert.equal(args[0], source);
        assert.equal(args[1], 4);
        return result;
    } };
    assert.equal(await readBufferIntoAsync(module, source, target), 4);
    result.fill(0);
    assert.deepEqual(storage, Uint8Array.of(91, 1, 2, 3, 4, 91));
});

test('a failed or malformed read leaves the target intact, and transfer during a read rejects', async () => {
    const dest = new Uint8Array(4).fill(9);
    for (const value of [undefined, new Uint8Array(3), new Uint16Array(2), new Uint8Array(5)]) {
        await assert.rejects(readBufferIntoAsync({ readBuffer: () => value }, {}, dest), /invalid readBuffer/);
    }
    await assert.rejects(readBufferIntoAsync({ readBuffer() { throw Error('gone'); } }, {}, dest), /gone/);
    assert.deepEqual(dest, Uint8Array.of(9, 9, 9, 9));
    const pending = readBufferIntoAsync({ readBuffer: async () => new Uint8Array(4) }, {}, dest);
    const moved = structuredClone(dest, { transfer: [dest.buffer] });
    await assert.rejects(pending, TypeError);
    assert.deepEqual(moved, Uint8Array.of(9, 9, 9, 9));
});
