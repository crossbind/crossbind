// Each producer owns a distinct callback. A slot is busy until the request
// AND the last callback have arrived. A producer returns to the back of the
// queue after each turn, so a fast reply cannot monopolize the next slot.
const count = 8192;
const producers = 4;
const profiles = [
    [4096, 4, 1], [4096, 2, 1], [4096, 1, 1], [2048, 4, 1], [2048, 2, 1],
    [4096, 4, 8], [4096, 2, 8],
];
const rounds = 12;
const now = () => performance.now();

// Use the same cancellation point for each profile in a round. Stratify
// the seeded draws over the whole stream, including the last request.
export function stopPoint(round) {
    const rand = (Math.imul(round + 1, 1103515245) + 12345) >>> 0;
    return 1 + Math.floor(((round * 7 % rounds) + rand / 4294967296) * (count - 1) / rounds);
}

export async function compete(m, [size, limit, width], round, cancel) {
    const order = Array.from({ length: producers }, (_, i) => (i + round) % producers);
    const victim = Math.floor(round * producers / rounds);
    const cutoff = cancel ? stopPoint(round) : 0;
    const controller = new AbortController();
    const emit = width === 1 ? m.benchTimedEmit : m.benchTimedEmit8;
    let outstanding = 0;
    let high = 0;
    let stopped;
    let rest;
    let release;
    let failure;
    let longest;
    let maxNative = 0;
    const states = order.map(id => {
        const s = { id, sent: 0, seen: 0 };
        const accept = value => {
            if (s.seen >= s.sent || value !== id * count + s.seen) failure ??= Error('Wrong producer or sequence');
            ++s.seen;
            --outstanding;
            if (s.seen === 1) s.first = now();
            if (id === victim && s.seen === cutoff) {
                stopped = now();
                controller.abort();
            }
            if (s.seen === s.sent) {
                s.last = now();
                s.drain();
            }
        };
        s.visit = width === 1 ? accept : (a, b, c, d, e, f, g, h) => {
            accept(a); accept(b); accept(c); accept(d);
            accept(e); accept(f); accept(g); accept(h);
        };
        return s;
    });
    const queue = states.slice();
    let closed = false;
    const free = s => {
        if (!s.releasing) s.releasing = m.releaseCallback(s.visit).then(ok => {
            if (!ok) throw Error('Unreleased callback');
        });
        return s.releasing;
    };
    async function pump() {
        while (queue.length && !closed) {
            const s = queue.shift();
            const start = s.id * count + s.sent;
            s.sent += size;
            outstanding += size;
            high = Math.max(high, outstanding);
            const drained = new Promise(resolve => { s.drain = resolve; });
            const before = now();
            let reply;
            const result = emit(s.visit, start, size).then(ns => {
                reply = now();
                if (!Number.isFinite(ns) || ns < 0) throw Error('Invalid C++ timer');
                return ns / 1e6;
            });
            const [native] = await Promise.all([result, drained]);
            if (closed) return;
            if (failure) throw failure;
            const elapsed = Math.max(s.last, reply) - before;
            maxNative = Math.max(maxNative, native);
            if (!longest || elapsed > longest.elapsed) {
                longest = { elapsed, native, reply: reply - before, last: s.last - before };
            }
            if (s.id === victim && controller.signal.aborted) {
                rest = s.seen - cutoff;
                // Release this one immediately, without delaying unrelated work.
                release = free(s).then(() => now() - stopped, error => { failure ??= error; });
            } else if (s.seen < count) queue.push(s);
        }
    }
    let timer;
    const deadline = new Promise((_, reject) => {
        timer = setTimeout(() => reject(Error('Producer timed out')), 10000);
    });
    const start = now();
    try {
        const work = Promise.all(Array.from({ length: limit }, pump)).then(() => now() - start);
        const probe = now();
        const small = m.benchAdd(19, 23).then(value => {
            if (value !== 42) throw Error('Bad probe result');
            return now() - probe;
        });
        const [complete, add] = await Promise.race([Promise.all([work, small]), deadline]);
        const released = cancel ? await Promise.race([release, deadline]) : 0;
        if (failure) throw failure;
        if (outstanding !== 0 || controller.signal.aborted !== cancel) throw Error('Incomplete drain');
        for (const s of states) {
            const expected = cancel && s.id === victim ? Math.ceil(cutoff / size) * size : count;
            if (s.seen !== expected || s.sent !== expected) throw Error('Cancelled the wrong work');
        }
        const first = states.map(s => s.first);
        return { complete, add, high, spread: Math.max(...first) - Math.min(...first), longest, maxNative,
            ...(cancel && { victim, cutoff, rest, released }) };
    } catch (error) {
        failure = error;
        throw error;
    } finally {
        closed = true;
        clearTimeout(timer);
        const cleanup = states.filter(s => s.sent).map(free);
        if (failure) await Promise.allSettled(cleanup);
        else await Promise.all(cleanup);
    }
}

export async function contention(m) {
    const rows = profiles.map(([size, limit, width]) => ({ size, limit, width, full: [], stop: [] }));
    for (let i = -2; i < rounds; ++i) {
        for (let j = 0; j < rows.length; ++j) {
            const index = (i + j + rows.length) % rows.length;
            const row = rows[index];
            for (const mode of i % 2 ? ['stop', 'full'] : ['full', 'stop']) {
                const sample = await compete(m, profiles[index], (i + rounds) % rounds, mode === 'stop');
                if (i >= 0) row[mode].push(sample);
            }
        }
    }
    return { count, producers, rows };
}

export function checkContention(data) {
    if (data?.count !== count || data.producers !== producers || data.rows.length !== profiles.length) {
        throw Error('Incomplete contention report');
    }
    for (const [i, row] of data.rows.entries()) {
        if ([row.size, row.limit, row.width].join() !== profiles[i].join()) throw Error('Wrong profile');
        for (const mode of ['full', 'stop']) {
            if (row[mode].length !== rounds) throw Error('Missing trials');
            for (const [j, r] of row[mode].entries()) {
                const { elapsed, reply, native, last } = r.longest;
                const times = [r.complete, r.add, r.spread, r.maxNative, elapsed, reply, native, last];
                if (mode === 'stop') {
                    times.push(r.released);
                    if (r.cutoff !== stopPoint(j) || r.rest !== Math.ceil(r.cutoff / row.size) * row.size - r.cutoff
                        || r.victim !== Math.floor(j * producers / rounds)) throw Error('Wrong cancellation');
                }
                if (times.some(t => !Number.isFinite(t) || t < 0) || elapsed !== Math.max(reply, last)
                    || r.maxNative < native || r.high !== row.limit * row.size) throw Error('Invalid burst');
            }
        }
    }
}
