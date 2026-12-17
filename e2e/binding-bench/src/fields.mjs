import { summary } from './measure.mjs';

function check(ok, label) {
    if (!ok) throw Error('Field check failed: ' + label);
}

function rejects(fn, pattern) {
    try { fn(); } catch (error) {
        if (pattern.test(String(error))) return;
        throw error;
    }
    throw Error('Expected rejection ' + pattern);
}

function verify(Rect) {
    const rect = new Rect(1, 2, 3, 4);
    let before, other;
    try {
        before = rect.bounds();
        other = rect.clone();
        rejects(() => rect.setBounds(8, 9, 'bad', 11), /int|number/);
        check(rect.x === 1 && rect.y === 2 && rect.width === 3 && rect.height === 4, 'conversion before mutation');
        rect.x = 8;
        rejects(() => { rect.y = 'bad'; }, /int|number/);
        check(rect.x === 8 && rect.y === 2, 'independent field writes');
        rect.setBounds(-8, 9, 10, 11);
        check(other.x === -8 && other.height === 11, 'live alias');
        rect.delete();
        rejects(() => rect.x, /deleted/);
        rejects(() => { rect.width = 1; }, /deleted/);
        rejects(() => rect.bounds(), /deleted/);
        rejects(() => rect.delete(), /deleted/);
        check(other.width === 10, 'clone retains object');
        other.delete();
        check(before.size() === 4 && before.get(0) === 1 && before.get(3) === 4, 'independent snapshot');
    } finally {
        if (!rect.isDeleted()) rect.delete();
        if (other && !other.isDeleted()) other.delete();
        if (before) before.delete();
    }
}

function collect(samples) {
    const stats = {};
    for (const key of Object.keys(samples)) stats[key] = summary(samples[key]);
    return stats;
}

// The complete read paths produce the same four JS values. Include the
// access and destruction of a returned vector in the synchronous path.
export function syncFields(Rect, now, calibrate = false) {
    verify(Rect);
    const rect = new Rect(1, 2, 3, 4);
    const read = () => [rect.x, rect.y, rect.width, rect.height];
    const calls = {
        get: () => rect.x,
        set: i => { rect.x = i; },
        read,
        snapshot() {
            const v = rect.bounds();
            try { return [v.get(0), v.get(1), v.get(2), v.get(3)]; }
            finally { v.delete(); }
        },
        write(i) { rect.x = i; rect.y = -i; rect.width = i + 2; rect.height = i + 3; },
        update: i => rect.setBounds(i, -i, i + 2, i + 3),
        createDelete() { new Rect(1, 2, 3, 4).delete(); },
        cloneDelete() { rect.clone().delete(); },
    };
    const keys = Object.keys(calls);
    const samples = {};
    for (const k of keys) samples[k] = [];
    const batches = {};
    try {
        for (let round = 0; round < 32; ++round) {
            for (let j = 0; j < keys.length; ++j) {
                const key = keys[(round + j) % keys.length];
                const call = calls[key];
                // Browser clocks can have a 1 ms tick. Adapt during
                // warmup only and keep the timed batch size fixed.
                let n = batches[key] || 1024;
                let result, duration;
                for (;;) {
                    rect.setBounds(round, -1, 2, 3);
                    const start = now();
                    for (let i = 0; i < n; ++i) result = call(i);
                    duration = now() - start;
                    if (!calibrate || round >= 8 || duration >= 4 || n >= 1048576) break;
                    n *= 2;
                }
                batches[key] = n;
                const elapsed = duration * 1e6 / n;
                if (round >= 8) samples[key].push(elapsed);
                if (key === 'get') check(result === round, key);
                if (key === 'set') check(rect.x === n - 1, key);
                if (key === 'read' || key === 'snapshot') check(result.join() === [round, -1, 2, 3].join(), key);
                if (key === 'write' || key === 'update') check(read().join() === [n - 1, 1 - n, n + 1, n + 2].join(), key);
            }
        }
        return { mode: 'sync', batches, ns: collect(samples) };
    } finally { rect.delete(); }
}

// The final read is an ordering fence for fire-and-forget assignments.
// It is included in both write timings. All timings are in ns per operation.
export async function remoteFields(Rect) {
    const rect = await new Rect(1, 2, 3, 4);
    const calls = {
        serial: async () => [await rect.x, await rect.y, await rect.width, await rect.height],
        parallel: () => Promise.all([rect.x, rect.y, rect.width, rect.height]),
        snapshot: () => rect.bounds(),
        write: async i => {
            rect.x = i; rect.y = -i; rect.width = i + 2; rect.height = i + 3;
            return rect.bounds();
        },
        update: async i => { await rect.setBounds(i, -i, i + 2, i + 3); return rect.bounds(); },
        apply: i => rect.applyBounds(i, -i, i + 2, i + 3),
    };
    const keys = Object.keys(calls);
    const samples = {};
    for (const key of keys) samples[key] = [];
    const n = 96;
    try {
        let invalid = false;
        try { await rect.applyBounds(8, 9, 'bad', 11); }
        catch (error) {
            if (!/int|number/.test(String(error))) throw error;
            invalid = true;
        }
        check(invalid && (await rect.bounds()).join() === '1,2,3,4', 'remote conversion before mutation');
        for (let round = 0; round < 36; ++round) {
            for (let j = 0; j < keys.length; ++j) {
                const key = keys[(round + j) % keys.length];
                const call = calls[key];
                await rect.setBounds(round, -1, 2, 3);
                const results = [];
                const start = performance.now();
                for (let i = 0; i < n; ++i) results.push(await call(i));
                const elapsed = (performance.now() - start) * 1e6 / n;
                if (round >= 6) samples[key].push(elapsed);
                for (let i = 0; i < n; ++i) {
                    const expected = key === 'write' || key === 'update' || key === 'apply'
                        ? [i, -i, i + 2, i + 3] : [round, -1, 2, 3];
                    check(Array.isArray(results[i]) && results[i].join() === expected.join(), key);
                }
                if (key === 'apply') check((await rect.bounds()).join() === results[n - 1].join(), 'stored result');
            }
        }
    } finally { await rect.delete(); }
    let deleted = false;
    try { await rect.x; }
    catch (error) {
        if (!/deleted|released/.test(String(error))) throw error;
        deleted = true;
    }
    check(deleted, 'remote read after delete');
    return { mode: 'promise', n, ns: collect(samples) };
}
