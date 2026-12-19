import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { bindBufferReader, bindBufferWriter } from '@crossbind/extension-cpp/src/bufferOutput.js';
import { summary } from './src/measure.mjs';
import { mono, pixels, stereo } from './src/media.mjs';

const cases = {
    pcm128: { frames: 128, batch: 512 },
    pcm4096: { frames: 4096, batch: 32 },
    webp512: { width: 512, height: 512, batch: 1 },
    webp1080: { width: 1920, height: 1080, batch: 1 },
};
const load = createRequire(import.meta.url);
async function open(target) {
    if (target === 'js') return null;
    const m = target === 'native'
        ? load('./dist/media/crossbind-binding-bench.native.cjs').sync()
        : await load('./dist/media/crossbind-binding-bench-wasm-wasm32-st-release.node.js')();
    assert.equal(typeof m.benchMono, 'function');
    assert.equal(typeof m.benchDecode, 'function');
    return m;
}

// Prepare once outside all timed processes. Both decoders receive the same bitstream.
function encode(m, { width, height }) {
    const rgba = pixels(width, height);
    const capacity = rgba.length + 65536;
    const src = m.allocBuffer(rgba.length);
    const dst = m.allocBuffer(capacity);
    try {
        m.writeBuffer(src, rgba);
        const size = m.benchEncode(src, dst, width, height, capacity);
        const data = Buffer.from(m.readBuffer(dst, size));
        assert.equal(data.toString('ascii', 8, 12), 'WEBP');
        return data;
    } finally {
        src.delete();
        dst.delete();
    }
}

function memory() {
    const { rss, arrayBuffers, external } = process.memoryUsage();
    return { rss, arrayBuffers, external, peakRSS: process.resourceUsage().maxRSS * 1024 };
}

function measure(m, mode, { frames, width, height, batch }, stream) {
    const input = frames ? stereo(frames) : stream;
    const expected = frames ? mono(input, new Uint8Array(frames * 2)) : pixels(width, height);
    const n = expected.length;
    const src = m?.allocBuffer(input.length);
    const dst = m?.allocBuffer(n);
    const storage = new Uint8Array(n + 2).fill(91);
    const dest = storage.subarray(1, n + 1);
    const into = m && bindBufferReader(m);
    const from = m && bindBufferWriter(m);
    const write = mode === 'both' ? () => from(src, input) : () => m.writeBuffer(src, input);
    const processFrame = frames ? () => m.benchMono(src, dst, frames)
        : () => m.benchDecode(src, dst, input.length, width, height);
    const read = mode === 'fresh' ? () => m.readBuffer(dst, n) : () => {
        into(dst, dest);
        return dest;
    };
    const frame = m ? () => { write(); processFrame(); return read(); } : () => mono(input, dest);
    // Keep consumption identical and bounded. Full comparisons run outside the timers.
    const consume = bytes => bytes[0] + bytes[n >>> 1] + bytes[n - 2];
    const verify = () => {
        dest.fill(91);
        if (m) {
            m.writeBuffer(src, new Uint8Array(input.length));
            m.writeBuffer(dst, new Uint8Array(n));
        }
        const result = frame();
        assert.equal(result.length, n);
        assert.equal(Buffer.compare(result, expected), 0);
        assert.equal(storage[0], 91);
        assert.equal(storage[n + 1], 91);
    };
    try {
        verify();
        let checksum = 0;
        const block = () => {
            for (let i = 0; i < batch; i++) checksum += consume(frame());
        };
        for (let i = 0; i < 8; i++) block();
        globalThis.gc();
        const samples = [];
        const before = memory();
        const start = process.cpuUsage();
        for (let i = 0; i < 51; i++) {
            const t = performance.now();
            block();
            samples.push((performance.now() - t) * 1000 / batch);
        }
        const cpu = process.cpuUsage(start);
        const after = memory();
        assert.equal(checksum, consume(expected) * batch * (8 + samples.length));
        verify();

        // Profile a second pass so the stage clocks cannot inflate total or CPU.
        const stages = {};
        if (m) {
            for (const [key, step] of Object.entries({ write, processFrame, read, consume: () => consume(expected) })) {
                const timings = [];
                let last;
                for (let j = 0; j < 33; j++) {
                    const t = performance.now();
                    for (let i = 0; i < batch; i++) last = step();
                    const us = (performance.now() - t) * 1000 / batch;
                    if (j >= 2) timings.push(us);
                }
                if (key === 'read') assert.equal(Buffer.compare(last, expected), 0);
                if (key === 'consume') assert.equal(last, consume(expected));
                stages[key] = summary(timings);
            }
            verify();
        }
        return {
            batch, inputBytes: input.length, outputBytes: n, decoder: m?.benchDecoderVersion(),
            digest: createHash('sha256').update(expected).digest('hex'),
            totalUs: summary(samples), stagesUs: stages,
            cpuUs: (cpu.user + cpu.system) / (batch * samples.length), before, after,
        };
    } finally {
        src?.delete();
        dst?.delete();
    }
}

function contracts(m) {
    const small = m.allocBuffer(3);
    const large = m.allocBuffer(16);
    try {
        m.writeBuffer(large, new Uint8Array(16));
        assert.throws(() => m.benchMono(small, large, 1));
        assert.throws(() => m.benchMono(large, small, 2));
        assert.throws(() => m.benchMono(large, large, 1));
        assert.throws(() => m.benchMono(large, small, 0));
        assert.throws(() => m.benchDecode(large, small, 16, 1, 1));
        assert.throws(() => m.benchDecode(small, large, 3, 1, 1));
    } finally {
        small.delete();
        large.delete();
    }
}

function run() {
    const rows = [];
    const child = (args, input) => execFileSync(process.execPath, ['--expose-gc', import.meta.filename, ...args],
        { input, maxBuffer: 16 * 1024 * 1024 });
    for (const [key, config] of Object.entries(cases)) {
        const data = config.frames ? Buffer.alloc(0) : child(['encode', key]);
        const variants = ['native', 'wasm'].flatMap(t => ['fresh', 'reuse', 'both'].map(v => [t, v]));
        if (config.frames) variants.push(['js', 'reuse']);
        const group = [];
        for (let round = 0; round < 4; round++) {
            for (const [target, mode] of round % 2 ? variants.toReversed() : variants) {
                const row = JSON.parse(child([target, key, mode], data));
                group.push({ key, target, mode, round, ...row });
            }
        }
        assert.equal(new Set(group.map(r => r.digest)).size, 1);
        assert.equal(new Set(group.filter(r => r.target !== 'js').map(r => r.decoder)).size, 1);
        rows.push(...group);
    }
    console.log(JSON.stringify({ node: process.version, platform: process.platform, arch: process.arch, rows }));
}

const [target, key, mode] = process.argv.slice(2);
if (!target) run();
else if (target === 'encode') process.stdout.write(encode(await open('native'), cases[key]));
else {
    const m = await open(target);
    if (m && key === 'pcm128') contracts(m);
    console.log(JSON.stringify(measure(m, mode, cases[key], readFileSync(0))));
}
