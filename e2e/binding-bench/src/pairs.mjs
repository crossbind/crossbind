import { bindBufferReader, bindBufferWriter } from '@crossbind/extension-cpp/src/bufferOutput.js';
import { summary } from './measure.mjs';

// Inputs already exist in pairs. Both complete paths write the same JS
// output, with allocations and correctness checks outside the timed loops.
function measure(m, read, write, now, count) {
    const add = m.benchAdd;
    const grouped = m.benchAddPairs;
    const src = new Int16Array(count * 2 + 2).subarray(1, 1 + count * 2);
    const storage = new Int32Array(count + 2).fill(123456);
    const dst = storage.subarray(1, 1 + count);
    const input = m.allocBuffer(src.byteLength);
    const output = m.allocBuffer(dst.byteLength);
    const methods = {
        js() { for (let i = 0; i < count; i++) dst[i] = src[i * 2] + src[i * 2 + 1]; },
        scalar() { for (let i = 0; i < count; i++) dst[i] = add(src[i * 2], src[i * 2 + 1]); },
        write() { write(input, src); },
        kernel() { grouped(input, output, count); },
        read() { read(output, dst); },
        batch() { write(input, src); grouped(input, output, count); read(output, dst); },
    };
    const keys = Object.keys(methods);
    const samples = {};
    for (const key of keys) samples[key] = [];
    const repetitions = Math.min(4096, Math.floor(65536 / count));
    try {
        for (let round = 0; round < 30; ++round) {
            for (let j = 0; j < src.length; ++j) src[j] = (j * 7231 + round * 359) & 65535;
            for (let j = 0; j < keys.length; ++j) {
                const key = keys[(round + j) % keys.length];
                const run = methods[key];
                dst.fill(123456);
                if (key === 'kernel' || key === 'read') write(input, src);
                if (key === 'read') grouped(input, output, count);
                const start = now();
                for (let i = 0; i < repetitions; ++i) run();
                const ns = (now() - start) * 1e6 / (repetitions * count);
                if (round >= 6) samples[key].push(ns);
                if (key === 'write') grouped(input, output, count);
                if (key === 'write' || key === 'kernel') read(output, dst);
                if (storage[0] !== 123456 || storage[count + 1] !== 123456) throw Error('Out of range ' + key);
                for (let i = 0; i < count; ++i) {
                    if (dst[i] !== src[2 * i] + src[2 * i + 1]) throw Error('Wrong result ' + key);
                }
            }
        }
        const ns = {};
        for (const key of keys) ns[key] = summary(samples[key]);
        return { count, repetitions, ns };
    } finally {
        input.delete();
        output.delete();
    }
}

export function measurePairs(m, now) {
    const read = bindBufferReader(m);
    const write = bindBufferWriter(m);
    const counts = [
        1, 2, 4, 5, 6, 7, 8, 9, 10, 12, 13, 14, 15, 16, 17, 18, 20, 24, 32,
        60, 64, 68, 72, 80, 96, 128, 256, 512, 1024, 4096,
    ];
    return counts.map(count => measure(m, read, write, now, count));
}
