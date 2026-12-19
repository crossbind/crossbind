import { summary } from './measure.mjs';

function check(ok, what) {
    if (!ok) throw Error('Callback check failed: ' + what);
}

// A Promise wrapped around a local result cannot yield inside a native call.
// Check event order without relying on timers or a busy wait.
export async function checkTurn(m, remote) {
    const order = [];
    const checkpoint = Promise.resolve().then(() => order.push('before'));
    if (remote) {
        const result = m.benchAdd(19, 23);
        check(typeof result?.then === 'function', 'remote Promise');
        order.push('sent');
        check(await result === 42, 'remote result');
        order.push('reply');
        check(order.join() === 'sent,before,reply', 'remote turn');
    } else {
        const visit = (i, n) => {
            order.push(m.benchAdd(i, n));
            if (!i) Promise.resolve().then(() => order.push('inside'));
            return 1;
        };
        try {
            const result = m.benchVisit(visit, 3);
            check(result === 3 && order.join() === '3,4,5', 'synchronous traversal');
            order.push('return');
            await Promise.resolve(result);
            order.push('wrapped');
            check(order.join() === '3,4,5,return,before,inside,wrapped', 'local turn');
        } finally { check(m.releaseCallback(visit), 'turn release'); }
    }
    await checkpoint;
    return order;
}

function checkVisitor(m) {
    const seen = [];
    const stop = (i, total) => {
        seen.push(m.benchAdd(i, total));
        return i === 3 ? 0 : 1;
    };
    const fail = i => {
        seen.push(i);
        if (i === 3) throw Error('visitor failure');
        return 1;
    };
    let released;
    try {
        check(m.benchVisit(stop, 12) === 4 && seen.join() === '12,13,14,15', 'stop and reentry');
        seen.length = 0;
        let threw = false;
        try { m.benchVisit(fail, 12); }
        catch (e) {
            if (!String(e).includes('visitor failure')) throw e;
            threw = true;
        }
        check(threw && seen.join() === '0,1,2,3', 'first exception stops traversal');
        seen.length = 0;
        check(m.benchVisit(stop, 2) === 2 && seen.join() === '2,3', 'after exception');
    } finally {
        const failed = m.releaseCallback(fail);
        const stopped = m.releaseCallback(stop);
        released = failed && stopped;
    }
    check(released, 'visitor release');
    check(!m.releaseCallback(stop), 'slot released once');
}

// A dedicated function per width avoids a rest array for every callback.
// All paths check the same sequence, including values inside each group.
function receiver(accept) {
    return {
        one: a => accept(a),
        four(a, b, c, d) { accept(a); accept(b); accept(c); accept(d); },
        eight(a, b, c, d, e, f, g, h) {
            accept(a); accept(b); accept(c); accept(d);
            accept(e); accept(f); accept(g); accept(h);
        },
    };
}

function stats(samples) {
    const out = {};
    for (const key of Object.keys(samples)) out[key] = summary(samples[key]);
    return out;
}

export function syncCallbacks(m, now, blocks = 1) {
    checkVisitor(m);
    const n = 2048;
    let next = 0;
    const f = receiver(value => {
        if (value !== next++) throw Error('Out of order');
    });
    const calls = {
        js(start) { for (let i = 0; i < n; ++i) f.one(start + i); },
        repeated(start) { for (let i = 0; i < n; ++i) m.benchEmit(f.one, start + i, 1); },
        one: start => m.benchEmit(f.one, start, n),
        four: start => m.benchEmit4(f.four, start, n),
        eight: start => m.benchEmit8(f.eight, start, n),
    };
    const keys = Object.keys(calls);
    const samples = {};
    for (const key of keys) samples[key] = [];
    try {
        for (let round = 0; round < 35; ++round) {
            for (let j = 0; j < keys.length; ++j) {
                const key = keys[(round + j) % keys.length];
                const call = calls[key];
                const start = round * n;
                const begin = now();
                for (let block = 0; block < blocks; ++block) {
                    next = start;
                    call(start);
                    check(next === start + n, key);
                }
                const ns = (now() - begin) * 1e6 / (n * blocks);
                if (round >= 10) samples[key].push(ns);
            }
        }
        return { mode: 'sync', n, blocks, ns: stats(samples) };
    } finally {
        for (const key of Object.keys(f)) m.releaseCallback(f[key]);
    }
}

// Measure the host half of a push without WebView scheduling. The first
// sample covers encoding and enqueue, the second drains through a real poll.
export function hostCallbacks(scope, now) {
    const n = 1024;
    const samples = {};
    let response;
    scope.__host_reply = (_, reply) => { response = reply; };
    const calls = {
        one: i => scope.__crossbind_called(1, 2, i),
        four: i => scope.__crossbind_called(1, 2, i, i + 1, i + 2, i + 3),
        eight: i => scope.__crossbind_called(1, 2, i, i + 1, i + 2, i + 3, i + 4, i + 5, i + 6, i + 7),
    };
    const keys = Object.keys(calls);
    const widths = { one: 1, four: 4, eight: 8 };
    for (const key of keys) {
        samples[key + 'Queue'] = [];
        samples[key + 'Flush'] = [];
    }
    for (let round = 0; round < 30; ++round) {
        for (let j = 0; j < keys.length; ++j) {
            const key = keys[(round + j) % keys.length];
            const call = calls[key];
            const width = widths[key];
            response = undefined;
            const start = now();
            for (let i = 0; i < n; i += width) call(i);
            const queued = now();
            scope.__crossbind_receive('poll', '["events",0,[],[]]', 1, 'app');
            const flushed = now();
            const [failed, entries] = JSON.parse(response);
            check(!failed && entries.length === n / width, 'poll length');
            let next = 0;
            for (const [kind, id, args] of entries) {
                check(kind === 'cb' && id === 2 && args.length === width, 'poll entry');
                for (const value of args) check(value === next++, 'poll order');
            }
            if (round >= 6) {
                samples[key + 'Queue'].push((queued - start) * 1e6 / n);
                samples[key + 'Flush'].push((flushed - queued) * 1e6 / n);
            }
        }
    }
    return stats(samples);
}

async function withDeadline(work, detail) {
    let timer;
    const deadline = new Promise((_, reject) => {
        timer = setTimeout(() => reject(Error('Incomplete callback burst ' + detail())), 10000);
    });
    try { return await Promise.race([work, deadline]); }
    finally { clearTimeout(timer); }
}

// Cancellation is cooperative. The current burst must drain, even after
// the page decides not to send the next one. Reenter on a separate call.
async function checkPageStop(m) {
    let sending = false;
    let synchronous = false;
    let nestedIsPromise = false;
    const controller = new AbortController();
    const seen = [];
    let drain;
    let reenter;
    const nested = new Promise(resolve => { reenter = resolve; });
    const visit = value => {
        synchronous ||= sending;
        seen.push(value);
        if (value === 3) {
            controller.abort();
            const result = m.benchAdd(value, 10);
            nestedIsPromise = typeof result?.then === 'function';
            reenter(result);
        }
        if (seen.length % 8 === 0) drain();
    };
    let released;
    try {
        for (let start = 0; start < 24 && !controller.signal.aborted; start += 8) {
            const drained = new Promise(resolve => { drain = resolve; });
            sending = true;
            const reply = m.benchEmit(visit, start, 8);
            sending = false;
            await withDeadline(Promise.all([reply, drained, nested]), () => 'abort');
        }
        check(seen.join() === '0,1,2,3,4,5,6,7' && await nested === 13, 'stop at next page burst');
    } finally {
        released = await m.releaseCallback(visit);
    }
    check(released, 'abort callback release');
    return { synchronous, nestedIsPromise };
}

// Exercise the app contract without requiring a timed run or visible frames.
export async function appContract(m, invoke) {
    const modes = {};
    async function promise(key, value) {
        check(typeof value?.then === 'function', key);
        modes[key] = 'promise';
        return value;
    }
    check(await promise('add', m.benchAdd(19, 23)) === 42, 'add');
    const counter = await promise('new', new m.BenchCounter(40));
    try {
        check(await promise('field', counter.value) === 40, 'field');
        check(await promise('method', counter.increment(2)) === 42, 'method');
    } finally {
        await counter.delete();
    }
    const failure = m.benchFail();
    check(typeof failure?.then === 'function', 'remote exception');
    await failure.then(() => check(false, 'missing rejection'), error => {
        check(String(error).includes('bench failure'), 'exception text');
        modes.error = 'rejection';
    });
    const { synchronous, nestedIsPromise } = await checkPageStop(m);
    check(!synchronous && nestedIsPromise, 'unexpected synchronous notification or reentry');
    modes.callback = 'async notification';
    modes.reentry = 'no sync return';
    const values = [];
    const options = { a: 21, b: 21 };
    await invoke('benchprobe.event', options, { onMessage: value => values.push(value) });
    check(values.length === 1 && values[0] === 42, 'event before completion');
    for (const path of ['add', 'job']) check(await invoke('benchprobe.' + path, options) === 42, path);
    return modes;
}

// A Worker cannot clone a function. Check both recovery on the same
// channel and termination while a different call awaits its response.
export async function workerCallbacks(initNative, bindings) {
    await initNative({ useWorker: true });
    const first = bindings();
    let called = false;
    const listener = () => { called = true; };
    const errors = [];
    for (let i = 0; i < 3; ++i) {
        try { await first.benchEmit(listener, 0, 8); }
        catch (error) { errors.push(error.name); }
    }
    check(!called && errors.length === 3 && errors.every(name => name === 'DataCloneError'), 'worker clone');
    check(await first.benchAdd(1, 2) === 3, 'worker recovery');
    const pending = first.benchAdd(2, 3).then(() => 'resolved', error => error.name);
    initNative.terminate();
    check(await pending === 'AbortError', 'pending worker call');
    await initNative({ useWorker: true });
    check(await bindings().benchAdd(3, 4) === 7, 'restarted worker');
    initNative.terminate();
    return { mode: 'worker', errors, restarted: true };
}

export function checkPageReport(report) {
    check(report?.mode === 'promise' && report.n === 4096, 'page report');
    for (const key of ['one', 'four', 'eight']) {
        const { first, reply, last, complete } = report.ms[key];
        for (const metric of [first, reply, last, complete, report.nativeNs[key]]) {
            check(metric.samples.length === 24, 'sample count');
            const { p50, p95 } = summary(metric.samples);
            check(metric.p50 === p50 && metric.p95 === p95, 'percentiles');
        }
        for (let i = 0; i < 24; ++i) {
            check(first.samples[i] <= last.samples[i]
                && complete.samples[i] === Math.max(reply.samples[i], last.samples[i]), 'delivery times');
        }
    }
}

// A page function returns no value to C++. Both the request and the last
// notification must arrive before the next burst can start.
export async function pageCallbacks(m, n = 4096) {
    await checkPageStop(m);
    const samples = {};
    const nativeNs = {};
    let current;
    const f = receiver(value => {
        const state = current;
        if (state.seen === 0) state.first = performance.now();
        if (value !== state.start + state.seen) state.invalid = true;
        if (++state.seen === n) {
            state.last = performance.now();
            state.done();
        }
    });
    const emit = { one: m.benchTimedEmit, four: m.benchTimedEmit4, eight: m.benchTimedEmit8 };
    const keys = Object.keys(emit);
    const used = new Set();
    let released;
    for (const key of keys) {
        samples[key] = { first: [], reply: [], last: [], complete: [] };
        nativeNs[key] = [];
    }
    try {
        for (let i = 0; i < 30; ++i) {
            for (let j = 0; j < keys.length; ++j) {
                const key = keys[(i + j) % keys.length];
                const start = (i * keys.length + j) * n;
                current = { start, seen: 0 };
                const drained = new Promise(resolve => { current.done = resolve; });
                used.add(key);
                const before = performance.now();
                const replied = emit[key](f[key], start, n).then(ns => {
                    current.reply = performance.now();
                    if (i >= 6) nativeNs[key].push(ns / n);
                });
                await withDeadline(Promise.all([drained, replied]), () => key + ' ' + current.seen);
                check(!current.invalid && current.seen === n, 'page order ' + key);
                if (i >= 6) {
                    current.complete = Math.max(current.last, current.reply);
                    for (const part of Object.keys(samples[key])) samples[key][part].push(current[part] - before);
                }
            }
        }
    } finally {
        released = await Promise.all([...used].map(key => m.releaseCallback(f[key])));
    }
    check(released.every(Boolean), 'page callback release');
    for (const key of keys) samples[key] = stats(samples[key]);
    return { mode: 'promise', n, ms: samples, nativeNs: stats(nativeNs) };
}
