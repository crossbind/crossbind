import { summary } from './measure.mjs';

const one = 'benchprobe.add';
const many = 'benchprobe.addMany';
const flat = 'benchprobe.addFlat';

async function rejected(task, pattern) {
    try { await task(); } catch (error) {
        if (pattern.test(error.message)) return;
        throw error;
    }
    throw Error('Expected ' + pattern);
}

async function checkLimits(invoke) {
    await rejected(() => invoke(many, { items: [] }), /group size/);
    await rejected(() => invoke(many, { items: Array(9).fill({ a: 1, b: 2 }) }), /group size/);
    await rejected(() => invoke(many, { items: [{ a: 2, b: 3 }, { a: 1.5, b: 2 }] }), /bench integer/);
    await rejected(() => invoke(flat, { items: [1, 1, 2] }), /group size/);
    await rejected(() => invoke(flat, { items: [1, 1, 2, 1000001] }), /bench integer/);
    const aborted = new AbortController();
    aborted.abort(new Error('cancelled group'));
    await rejected(() => invoke(flat, { items: [1, 2] }, { signal: aborted.signal }), /cancelled group/);
}

// Independent pure additions only. Each timed block has the same number
// of results. The page builds each request and checks every position.
export async function smallGroups(invoke, { count = 128, rounds = 16 } = {}) {
    if (!Number.isInteger(count) || count < 8 || count > 8192 || count % 8 ||
        !Number.isInteger(rounds) || rounds < 1 || rounds > 100) throw RangeError('Invalid group workload');
    await checkLimits(invoke);
    const cases = [];
    for (const width of [1, 2, 4, 8]) {
        for (const mode of ['serial', 'parallel', 'objects', 'flat']) {
            cases.push({ mode, width, samples: [] });
        }
    }
    async function group(mode, width, base) {
        let results = [];
        if (mode === 'flat') {
            const items = [];
            for (let i = 0; i < width; i++) items.push(base + i, i + 2);
            results = await invoke(flat, { items });
        } else {
            const items = [];
            for (let i = 0; i < width; i++) items.push({ a: base + i, b: i + 2 });
            if (mode === 'objects') results = await invoke(many, { items });
            else if (mode === 'parallel') results = await Promise.all(items.map(item => invoke(one, item)));
            else for (const item of items) results.push(await invoke(one, item));
        }
        if (!Array.isArray(results) || results.length !== width) throw Error('Wrong group length');
        for (let i = 0; i < width; ++i) {
            if (results[i] !== base + 2 * i + 2) throw Error('Wrong group result at ' + i);
        }
    }
    for (let round = 0; round <= rounds; ++round) {
        for (let slot = 0; slot < cases.length; ++slot) {
            const { width, mode, samples } = cases[(slot + round * 5) % cases.length];
            const start = performance.now();
            for (let i = 0; i < count; i += width) await group(mode, width, round * count + i);
            if (round) samples.push((performance.now() - start) * 1000 / count);
        }
    }
    return cases.map(({ width, mode, samples }) => ({
        width, mode, count, calls: mode === 'flat' || mode === 'objects' ? count / width : count,
        ...summary(samples),
    }));
}
