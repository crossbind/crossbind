import { summary } from './measure.mjs';

const total = 32768;
const profiles = [
    ['all', 8192, 4, 1],
    ['oneBatch', 8192, 1, 1],
    ['smallBatch', 1024, 1, 1],
    ['grouped', 8192, 4, 8],
    ['smallGrouped', 1024, 1, 8],
];

// The small add is submitted immediately behind the first window. Do not
// wait for it before sending more work. Limit outstanding values by waiting
// for both the replies and the page's callbacks at each window boundary.
async function trial(m, size, window, width, cancel = false) {
    const stop = cancel ? new AbortController() : null;
    let cancelledAt;
    const emit = width === 1 ? m.benchEmit : m.benchEmit8;
    let seen = 0;
    let sent = 0;
    let high = 0;
    let invalid = false;
    let drain;
    let probe;
    let add;
    let atReply;
    let complete;
    const accept = value => {
        if (stop && !seen) {
            cancelledAt = performance.now();
            stop.abort();
        }
        if (seen !== value) invalid = true;
        if (++seen === sent) drain();
    };
    const visit = width === 1 ? accept : (a, b, c, d, e, f, g, h) => {
        accept(a); accept(b); accept(c); accept(d);
        accept(e); accept(f); accept(g); accept(h);
    };
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(Error('Missing delivery at ' + seen + '/' + sent)), 10000);
    });
    const begin = performance.now();
    let released;
    try {
        while (sent < total && !stop?.signal.aborted) {
            const start = sent;
            sent += size * window;
            high = Math.max(high, sent - seen);
            const requests = [new Promise(resolve => { drain = resolve; })];
            for (let i = start; i < sent; i += size) requests.push(emit(visit, i, size));
            if (!cancel && !probe) {
                const before = performance.now();
                probe = m.benchAdd(19, 23).then(value => {
                    add = performance.now() - before;
                    atReply = seen;
                    return { value };
                }, error => ({ error }));
            }
            await Promise.race([Promise.all(requests), timeout]);
            if (invalid || seen !== sent) throw Error('Out of order at ' + seen);
        }
        if (cancel) {
            complete = performance.now() - cancelledAt;
            if (!stop.signal.aborted || sent !== size * window) throw Error('Work sent after cancellation');
        } else {
            complete = performance.now() - begin;
            const result = await Promise.race([probe, timeout]);
            if ('error' in result) throw result.error;
            if (result.value !== 42) throw Error('Bad probe reply');
        }
    } finally {
        clearTimeout(timer);
        released = await m.releaseCallback(visit);
    }
    if (!released) throw Error('Callback slot retained');
    if (cancel) return { drain: complete, released: performance.now() - cancelledAt, remaining: seen - 1 };
    return { add, complete, atReply, high };
}

const windows = [1024, 2048, 4096, 8192, total].flatMap(n =>
    [1, 8].map(width => [width + 'x' + n, Math.min(n, 8192), Math.max(n / 8192, 1), width]));

export async function pagePressure(m, sweep = false) {
    const rows = (sweep ? windows : profiles).map(([name, size, window, width]) => ({
        name, size, window, width, add: [], complete: [], atReply: [], high: [],
        ...(sweep ? { drain: [], released: [], remaining: [] } : {}),
    }));
    for (let round = 0; round < 15; ++round) {
        for (let i = 0; i < rows.length; ++i) {
            const row = rows[(i + round) % rows.length];
            const results = await trial(m, row.size, row.window, row.width);
            if (sweep) Object.assign(results, await trial(m, row.size, row.window, row.width, true));
            if (round >= 3) for (const key of Object.keys(results)) row[key].push(results[key]);
        }
    }
    for (const row of rows) {
        for (const key of metrics(sweep)) row[key] = summary(row[key]);
    }
    return { total, rows };
}

function metrics(sweep) {
    const keys = ['add', 'complete', 'atReply', 'high'];
    return sweep ? [...keys, 'drain', 'released', 'remaining'] : keys;
}

export function checkPressure(report, sweep = false) {
    const expected = sweep ? windows : profiles;
    if (report?.total !== total || report.rows.length !== expected.length) throw Error('Missing pressure rows');
    for (const [i, row] of report.rows.entries()) {
        if ([row.name, row.size, row.window, row.width].join() !== expected[i].join()) throw Error('Bad pressure profile');
        for (const key of metrics(sweep)) {
            const { samples, p50, p95 } = row[key];
            const result = summary(samples);
            if (samples.length !== 12 || result.p50 !== p50 || result.p95 !== p95) throw Error('Bad sample ' + key);
        }
        if (sweep && (row.remaining.samples.some(n => n !== row.size * row.window - 1)
            || row.drain.samples.some((ms, j) => ms > row.released.samples[j]))) throw Error('Bad cancellation');
        if (row.high.samples.some(n => n !== row.size * row.window)
            || row.atReply.samples.some(n => !Number.isInteger(n) || n > total)) throw Error('Bad backlog');
    }
}
