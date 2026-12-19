import { mono, stereo } from './media.mjs';
import { summary } from './measure.mjs';

const count = 8;

// Each order once. Including transitions between rounds, every method
// follows every other method eight times. Warm up with the last four rows
// so the first measured row has the same predecessor as on a repeat.
const names = { j: 'js', s: 'serial', b: 'batch', p: 'packed' };
export const orders = [
    'bspj', 'bjsp', 'jbps', 'pjsb', 'sbpj', 'spjb',
    'pjbs', 'pbsj', 'bpjs', 'bsjp', 'sjpb', 'jpsb',
    'jsbp', 'bpsj', 'spbj', 'pbjs', 'jspb', 'psbj',
    'psjb', 'sjbp', 'sbjp', 'jpbs', 'bjps', 'jbsp',
].map(row => Array.from(row, key => names[key]));

export const wasmOrders = orders.map(row => row.map(key => key === 'js' ? 'wasm' : key));

async function compare(frames, run, batch, { render, wasm }) {
    const name = 'benchprobe.pcm' + frames;
    const inputs = Array.from({ length: count }, (_, i) => {
        const bytes = stereo(frames);
        bytes[1] = 15 * i;
        return bytes;
    });
    const n = frames * 2;
    const expected = inputs.map(input => mono(input, new Uint8Array(n)));
    const outputs = expected.map(() => new Uint8Array(n));
    const packed = new Uint8Array(count * frames * 4);
    const workerMs = [];
    let elapsed = 0;
    const methods = {
        js: render ? async () => {
            const reply = await render(inputs, outputs);
            elapsed += reply.workMs;
            return reply.outputs;
        } : () => inputs.map((input, i) => mono(input, outputs[i])),
        async serial() {
            const results = [];
            for (const input of inputs) results.push(await run(name, input));
            return results;
        },
        batch: () => batch(name, inputs),
        async packed() {
            inputs.forEach((input, i) => packed.set(input, i * input.length));
            const result = await run(name, packed);
            if (result.length !== count * n) throw Error('Invalid PCM length');
            return inputs.map((_, i) => result.subarray(i * n, (i + 1) * n));
        },
    };
    if (wasm) {
        delete methods.js;
        methods.wasm = () => wasm(inputs, outputs);
    }
    const sequence = wasm ? wasmOrders : orders;
    const keys = Object.keys(methods);
    const series = () => Object.fromEntries(keys.map(k => [k, []]));
    const groups = series();
    const first = series();
    const rest = series();
    // WebKit can round performance.now() to milliseconds. Time a run of
    // independent groups, then validate its last reply outside the clocks.
    const repetitions = frames === 128 ? 64 : 16;
    for (let round = -4; round < sequence.length; round++) {
        for (const key of sequence.at(round)) {
            elapsed = 0;
            const start = performance.now();
            let results = await methods[key]();
            const split = performance.now();
            for (let i = 1; i < repetitions; i++) results = await methods[key]();
            const end = performance.now();
            if (round >= 0) {
                if (render && key === 'js') workerMs.push(elapsed);
                groups[key].push((end - start) * 1000 / repetitions);
                first[key].push((split - start) * 1000);
                rest[key].push((end - split) * 1000 / (repetitions - 1));
            }
            if (results.length !== count) throw Error('Missing PCM blocks');
            for (let i = 0; i < count; i++) {
                const result = results[i];
                if (!(result instanceof Uint8Array) || result.length !== n ||
                    result.some((value, p) => value !== expected[i][p])) throw Error('Incorrect PCM data from ' + key);
            }
        }
    }
    const stats = data => Object.fromEntries(keys.map(k => [k, summary(data[k])]));
    return { frames, count, repetitions, ...(render && { workerMs }), groupUs: stats(groups), firstUs: stats(first), restUs: stats(rest) };
}

export async function checkParts(batch) {
    const part = (size, value) => Uint8Array.of(size & 255, size >> 8, value);
    for (const total of [65535, 65536, 65537]) {
        const sizes = [0, 3, total - 3];
        const inputs = sizes.map((size, i) => part(size, i + 1));
        const results = await batch('benchprobe.parts', inputs);
        if (results.length !== sizes.length) throw Error('Missing parts');
        for (const [i, result] of results.entries()) {
            if (!(result instanceof Uint8Array) || result.length !== sizes[i] ||
                result.buffer.byteLength !== sizes[i] || result.some(x => x !== i + 1)) throw Error('Invalid byte part');
        }
        results[1].fill(99);
        if (typeof structuredClone === 'function') structuredClone(results[1], { transfer: [results[1].buffer] });
        if (results[2][0] !== 3) throw Error('Shared byte result');
    }
    const mixed = await batch('benchprobe.parts', [part(32768, 7), part(32768, 8), part(0, 255)]);
    if (mixed[0][0] !== 7 || mixed[1][32767] !== 8 || mixed[2] !== 'text') throw Error('Invalid mixed result');
}

export async function audioGroups(run, batch, options = {}) {
    return [await compare(128, run, batch, options), await compare(4096, run, batch, options)];
}
