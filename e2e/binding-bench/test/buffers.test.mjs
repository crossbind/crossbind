import assert from 'node:assert/strict';
import test from 'node:test';
import { buffers, checkAttachments } from '../src/buffers.mjs';
import { javascript } from '../src/measure.mjs';

test('reports serial buffer blocks and catches deferred reads of caller storage', async () => {
    const invoke = (name, { size }) => {
        assert.equal(name, 'benchprobe.bytes');
        return new Uint8Array(size).fill(37);
    };
    const [row] = await buffers(javascript, invoke, [12]);
    assert.equal(row.batch, 64);
    for (const stage of ['write', 'read', 'result']) assert.equal(row.us[stage].samples.length, 15);
    await assert.rejects(buffers(javascript, invoke, [0]), /buffer size/);
    await assert.rejects(buffers({
        ...javascript,
        async writeBuffer(...args) {
            await Promise.resolve();
            javascript.writeBuffer(...args);
        },
    }, invoke, [12]), /snapshot/);
    await assert.rejects(buffers(javascript, () => new Uint8Array(12), [12]), /Invalid byte/);
});

test('simultaneous calls snapshot both views and preserve their order', async () => {
    const join = ({ parts }) => {
        const result = new Uint8Array(parts.reduce((n, part) => n + part.length, 0));
        let offset = 0;
        for (const part of parts) {
            result.set(part, offset);
            offset += part.length;
        }
        return result;
    };
    const core = {
        invoke: async (_, options) => join(options),
        runNativeBatch: async (_, parts) => parts.map(part => part.slice()),
    };
    assert.deepEqual(await checkAttachments(core, [0, 16384]),
        [[0, 1], [0, 2], [16384, 1], [16384, 2]]);
    await assert.rejects(checkAttachments({ ...core, runNativeBatch: async (_, parts) => {
        await Promise.resolve();
        return parts.map(part => part.slice());
    } }, [1]), /Wrong batch snapshot/);
    await assert.rejects(checkAttachments({ ...core, invoke: async (_, { parts }) =>
        join({ parts: [...parts].reverse() }) }, [1]), /Wrong attachment/);
});
