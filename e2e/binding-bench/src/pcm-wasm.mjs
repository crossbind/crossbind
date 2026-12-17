import { bindBufferReader, bindBufferWriter } from '@crossbind/extension-cpp/src/bufferOutput.js';
import { stereo, mono } from './media.mjs';
import { summary } from './measure.mjs';

// Time the same clip in separate loops to amortize the WebView clock.
// Measure end-to-end independently, since separate medians are not additive.
function stages(frames, write, mix, read) {
    const src = stereo(frames);
    const dst = new Uint8Array(frames * 2);
    const expected = mono(src, dst.slice());
    const operations = {
        write: () => write(src),
        kernel: () => mix(frames),
        read: () => read(dst),
        total() { write(src); mix(frames); read(dst); },
    };
    operations.total();
    return time(frames, operations, frames === 128 ? 2048 : 512, () => {
        if (dst.some((v, i) => v !== expected[i])) throw Error('Incorrect PCM stage output');
    });
}

function groups(frames, separate, write, mixGroup, read) {
    const inputs = Array.from({ length: 8 }, (_, i) => {
        const input = stereo(frames);
        input[1] = 15 * i;
        return input;
    });
    const expected = inputs.map(bytes => mono(bytes, new Uint8Array(frames * 2)));
    const outputs = expected.map(bytes => new Uint8Array(bytes.length));
    const src = new Uint8Array(8 * frames * 4);
    const dst = new Uint8Array(8 * frames * 2);
    const operations = {
        separate: () => separate(inputs, outputs),
        grouped() {
            for (let i = 0; i < 8; ++i) src.set(inputs[i], i * frames * 4);
            write(src);
            mixGroup(frames);
            read(dst);
            for (let i = 0; i < 8; ++i) outputs[i].set(dst.subarray(i * frames * 2, (i + 1) * frames * 2));
        },
    };
    return time(frames, operations, frames === 128 ? 256 : 64, () => {
        for (let i = 0; i < 8; ++i) {
            if (outputs[i].some((v, j) => v !== expected[i][j])) throw Error('Incorrect PCM group');
            outputs[i].fill(91);
        }
    });
}

function time(frames, operations, initial, verify) {
    const keys = Object.keys(operations);
    const samples = Object.fromEntries(keys.map(k => [k, []]));
    const repetitions = Object.fromEntries(keys.map(k => [k, initial]));
    for (let round = 0; round < 24; ++round) {
        for (let j = 0; j < keys.length; ++j) {
            const key = keys[(round + j) % keys.length];
            const run = operations[key];
            const n = repetitions[key];
            const start = performance.now();
            for (let i = 0; i < n; i++) run();
            const elapsed = performance.now() - start;
            // Calibrate only during warmup. A fast copy can otherwise fit
            // entirely inside a single tick of WebKit's millisecond clock.
            if (round < 4) {
                if (elapsed < 8) repetitions[key] *= 2;
            } else samples[key].push(elapsed * 1000 / n);
            verify();
        }
    }
    return { frames, repetitions, us: Object.fromEntries(keys.map(k => [k, summary(samples[k])])) };
}

// These handles live entirely in the page's local Wasm instance. The same
// pair serves both clip lengths, with the exact view length on each copy.
export async function withPcmWasm(module, measure) {
    if (typeof module.benchMono !== 'function') throw Error('Rebuild the fixture with BENCH_LOCAL_PCM=1');
    const write = bindBufferWriter(module);
    const read = bindBufferReader(module);
    const input = module.allocBuffer(8 * 4096 * 4);
    let output;
    try {
        output = module.allocBuffer(8 * 4096 * 2);
        const copyIn = bytes => write(input, bytes);
        const copyOut = bytes => read(output, bytes);
        const mix = frames => {
            if (module.benchMono(input, output, frames) !== undefined) throw Error('Expected synchronous PCM operation');
        };
        const mixGroup = frames => {
            if (module.benchMonoGroup(input, output, frames) !== undefined) throw Error('Expected synchronous PCM group');
        };
        const separate = (inputs, outputs) => {
            for (let i = 0; i < inputs.length; i++) {
                copyIn(inputs[i]);
                mix(inputs[i].byteLength / 4);
                copyOut(outputs[i]);
            }
            return outputs;
        };
        const report = await measure(separate);
        // Keep the microbenchmarks out of the mixed workload's timing.
        return {
            ...report,
            stages: [128, 4096].map(frames => stages(frames, copyIn, mix, copyOut)),
            groups: [128, 4096].map(frames => groups(frames, separate, copyIn, mixGroup, copyOut)),
        };
    } finally {
        output?.delete();
        input.delete();
    }
}
