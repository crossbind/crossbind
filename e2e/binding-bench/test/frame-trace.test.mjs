import assert from 'node:assert/strict';
import test from 'node:test';
import { javascript } from '../src/measure.mjs';
import { frameTrace, preloadFrames } from '../src/frame-trace.mjs';

test('records frame boundaries without URLs and restores fetch after errors', async () => {
    const original = globalThis.fetch;
    const fake = async () => ({ ok: true });
    globalThis.fetch = fake;
    let released = 0;
    try {
        const module = {
            allocBuffer(size) {
                return { bytes: new Uint8Array(size), delete() { released++; } };
            },
            async writeBuffer(buffer, bytes) {
                javascript.writeBuffer(buffer, bytes);
                await fetch('crossbind://app/b/frame?t=private');
            },
            async readBuffer(buffer) {
                await fetch('crossbind://app/b/result?t=private');
                return javascript.readBuffer(buffer);
            },
        };
        const rows = await frameTrace(module, async (_, { size }) => {
            await fetch('crossbind://app/b/result?t=private');
            return new Uint8Array(size).fill(37);
        }, 1);
        assert.deepEqual(rows.map(row => row.kind), ['write', 'read', 'result']);
        assert.equal(JSON.stringify(rows).includes('private'), false);
        assert.equal(globalThis.fetch, fake);
        await assert.rejects(frameTrace(module, () => { throw Error('test rejection'); }, 1), /test rejection/);
        assert.equal(globalThis.fetch, fake);
        assert.equal(released, 2);
    } finally {
        globalThis.fetch = original;
    }
});

test('preloads the requested transfer budget and releases the buffer after a corrupt reply', async () => {
    const result = new Uint8Array(131072).fill(37);
    let count = 0, released = 0;
    const module = {
        ...javascript,
        allocBuffer(size) {
            return { bytes: new Uint8Array(size), delete() { released++; } };
        },
    };
    const row = await preloadFrames(module, (_, { size }) => {
        assert.equal(size, result.length);
        count++;
        return result;
    }, 'few-small');
    assert.equal(row.rounds, 128);
    assert.equal(count * row.size, row.bytes);
    assert.equal(row.bytes, 16777216);
    await assert.rejects(preloadFrames(module, () => result, 'many-small'), /Bad preload/);
    await assert.rejects(preloadFrames(module, () => result, 'unknown'), /Unknown/);
    assert.equal(released, 2);
});
