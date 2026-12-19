import assert from 'node:assert/strict';
import test from 'node:test';
import { Worker } from 'node:worker_threads';
import { withPcmWorker } from '../src/pcm-client.mjs';
import { stereo, mono } from '../src/media.mjs';

for (const mode of ['clone', 'worker']) {
    test('PCM ' + mode + ' preserves the input order, ownership and FIR boundaries', async () => {
        const worker = new Worker(new URL('./pcm-thread.mjs', import.meta.url));
        worker.on('message', data => worker.onmessage({ data }));
        worker.on('error', error => worker.onerror(error));
        await withPcmWorker(worker, mode, async render => {
            for (const frames of [128, 4096]) {
                const inputs = Array.from({ length: 8 }, () => stereo(frames));
                const outputs = inputs.map(() => new Uint8Array(frames * 2));
                for (let round = 0; round < 3; ++round) {
                    inputs.forEach((bytes, i) => { bytes[1] = i * 12 + round; });
                    const copies = inputs.map(bytes => bytes.slice());
                    const buffers = [...inputs, ...outputs].map(bytes => bytes.buffer);
                    const pending = render(inputs, outputs);
                    for (const buffer of buffers) assert.equal(buffer.detached, mode === 'worker');
                    await assert.rejects(render(inputs, outputs), /Concurrent/);
                    const reply = await pending;
                    assert.ok(Number.isFinite(reply.workMs) && reply.workMs >= 0);
                    assert.deepEqual(inputs, copies);
                    assert.deepEqual(reply.outputs, copies.map(bytes => mono(bytes, new Uint8Array(frames * 2))));
                    if (mode === 'worker') assert.deepEqual(outputs, reply.outputs);
                    assert.equal(new Set(reply.outputs.map(bytes => bytes.buffer)).size, 8);
                }
            }
        });
    });
}

test('worker errors and malformed startup fail the measurement and release the worker', async () => {
    for (const ready of [false, true]) {
        let stopped = false;
        const worker = {
            postMessage() { this.onerror({ message: 'render failed' }); },
            terminate() { stopped = true; },
        };
        const pending = withPcmWorker(worker, 'clone', render => render([], []));
        worker.onmessage({ data: ready ? 'ready' : 'unknown' });
        await assert.rejects(pending, ready ? /render failed/ : /did not start/);
        assert.ok(stopped);
    }
});
