import assert from 'node:assert/strict';
import test from 'node:test';
import { mono, stereo } from '../src/media.mjs';
import { withPcmWasm } from '../src/pcm-wasm.mjs';
import { checkPcmReport } from '../src/pcm-profile.mjs';

function local(deleted) {
    return {
        allocBuffer(size) {
            return { data: new Uint8Array(size), delete() { deleted.push(size); } };
        },
        __crossbindWriteBufferFrom(handle, buffer, start, length) {
            handle.data.set(new Uint8Array(buffer, start, length));
            return length;
        },
        __crossbindReadBufferInto(handle, buffer, start, length) {
            new Uint8Array(buffer, start, length).set(handle.data.subarray(0, length));
            return length;
        },
        benchMonoGroup(input, output, frames) {
            for (let i = 0; i < 8; ++i) {
                mono(input.data.subarray(i * frames * 4, (i + 1) * frames * 4), output.data.subarray(i * frames * 2));
            }
        },
        benchMono(input, output, frames) {
            mono(input.data.subarray(0, frames * 4), output.data);
        },
    };
}

test('local PCM measures both clip lengths and keeps setup out of the stage loops', async () => {
    const deleted = [];
    const report = await withPcmWasm(local(deleted), render => {
        const inputs = [stereo(128), stereo(4096)];
        const outputs = inputs.map(bytes => new Uint8Array(bytes.length / 2));
        assert.equal(render(inputs, outputs), outputs);
        assert.deepEqual(outputs, inputs.map(bytes => mono(bytes, new Uint8Array(bytes.length / 2))));
        return { done: true };
    });
    assert.ok(report.done);
    assert.deepEqual(deleted, [65536, 131072]);
    assert.deepEqual(report.stages.map(row => row.frames), [128, 4096]);
    for (const { us } of report.groups) {
        for (const key of ['separate', 'grouped']) assert.equal(us[key].samples.length, 20);
    }
    for (const { us, frames, repetitions } of report.stages) {
        const initial = frames === 128 ? 2048 : 512;
        for (const key of ['write', 'kernel', 'read', 'total']) {
            assert.equal(us[key].samples.length, 20);
            assert.ok(repetitions[key] >= initial && repetitions[key] <= 16 * initial);
        }
    }
});

test('local PCM rejects an asynchronous kernel and frees both buffers', async () => {
    const deleted = [];
    const module = local(deleted);
    module.benchMono = async () => {};
    await assert.rejects(withPcmWasm(module, render => render([stereo(128)], [new Uint8Array(256)])), /synchronous/);
    assert.deepEqual(deleted, [65536, 131072]);
});

test('local PCM frees its input on allocation failure and rejects a missing binding', async () => {
    const deleted = [];
    const module = local(deleted);
    const alloc = module.allocBuffer;
    module.allocBuffer = n => {
        if (n === 65536) throw Error('no output');
        return alloc(n);
    };
    await assert.rejects(withPcmWasm(module, assert.fail), /no output/);
    assert.deepEqual(deleted, [131072]);
    await assert.rejects(withPcmWasm({}, assert.fail), /BENCH_LOCAL_PCM/);
});

test('a page report cannot stand in for a worker or local Wasm measurement', () => {
    const report = {
        orders: Array(24),
        audio: [128, 4096].map(frames => ({ frames, groupUs: { js: { samples: Array(24) } } })),
    };
    checkPcmReport(report, '--pcm');
    for (const profile of ['--pcm-worker', '--pcm-clone', '--pcm-wasm']) {
        assert.throws(() => checkPcmReport(report, profile), /Incomplete/);
        assert.throws(() => checkPcmReport({ ...report, mode: profile.slice(6) }, profile), /Incomplete/);
    }
});
