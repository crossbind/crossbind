import { connect } from '../../../extensions/app/js/lean-client.js';
import { summary } from './measure.mjs';

// No IPC. Exercise the actual client codec, scheduling and proxy with a
// constant, already encoded reply. The transport does not parse requests.
export async function clientLatency({ count = 2048, rounds = 15, connectClient = connect } = {}) {
    let sends = 0;
    const module = await connectClient({
        token: '', attachBytes: 16384,
        async send() { sends++; return '[0,42]'; },
    });
    const add = module.benchAdd;
    const method = module.counter.increment;
    const tests = {
        noArgs: () => add(),
        scalar: () => add(17, 25),
        lookup: () => module.benchAdd(17, 25),
        method: () => method(42),
        text: () => add('İstanbul 🧭'),
        tagged: () => add(17, -0),
        nested: () => add({ value: 42 }),
    };
    const times = Object.fromEntries(Object.keys(tests).map(key => [key, []]));
    const keys = Object.keys(tests);
    for (let i = -2; i < rounds; i++) {
        for (let j = 0; j < keys.length; j++) {
            const key = keys[(i + j + keys.length) % keys.length];
            const call = tests[key];
            const begin = performance.now();
            for (let n = 0; n < count; ++n) {
                if (await call() !== 42) throw Error('Wrong client result');
            }
            const elapsed = performance.now() - begin;
            if (i >= 0) times[key].push(elapsed * 1000 / count);
        }
    }
    if (sends !== count * keys.length * (rounds + 2)) throw Error('Missing client calls');
    return Object.fromEntries(keys.map(key => [key, { count, ...summary(times[key]) }]));
}

// The result itself is the correlation id. A batch owns a contiguous range,
// so the native recorder needs no private payloads or FIFO matching.
export async function latency(module, invoke, { count = 128, rounds = 15, widths = [1, 4, 8] } = {}) {
    const paths = {
        proxy: (a, b) => module.benchAdd(a, b),
        extension: (a, b) => invoke('benchprobe.add', { a, b }),
        queue: (a, b) => invoke('benchprobe.job', { a, b }),
    };
    const cases = widths.flatMap(width => Object.keys(paths).map(path => ({ path, width })));
    if (!cases.length || !Number.isInteger(count) || count < 1 || !Number.isInteger(rounds) || rounds < 1 ||
        widths.some(w => !Number.isInteger(w) || w < 1 || w > 8 || count % w) ||
        cases.length * count * (rounds + 1) > 800000) throw RangeError('Invalid latency workload');
    let id = 100000;
    const batches = [];
    async function check(call, key) {
        if (await call(key - 2, 2) !== key) throw Error('Mismatched reply for ' + key);
    }
    for (let round = 0; round <= rounds; round++) {
        for (let i = 0; i < cases.length; i++) {
            const { path, width } = cases[(round + i) % cases.length];
            const call = paths[path];
            const first = id;
            const begin = performance.now();
            if (width === 1) {
                for (let n = 0; n < count; n++) await check(call, id++);
            } else {
                for (let n = 0; n < count; n += width) {
                    const group = [];
                    for (let k = 0; k < width; k++) group.push(check(call, id++));
                    await Promise.all(group);
                }
            }
            const elapsed = performance.now() - begin;
            batches.push({ path, width, first, count, round, meanUs: elapsed * 1000 / count });
        }
    }
    return { batches, total: id - 100000 };
}
