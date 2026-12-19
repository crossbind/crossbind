import { summary } from './measure.mjs';

const host = globalThis;
const now = host.__benchClock;
const page = 11;
const listen = '["listen",0,["tick"],[1]]';
const poll = '["events",0,[],[]]';
const add = '["call",0,["benchAdd"],[19,23]]';
let reply;
host.__host_reply = (_, value) => { reply = value; };

function send(message) {
    reply = undefined;
    host.__crossbind_receive('pressure', message, page, 'app');
    if (reply === undefined) throw Error('Missing reply to ' + message);
    const result = reply;
    reply = undefined;
    return result;
}

function start() {
    send(listen);
    host.__crossbind_called(page, 1, -1);
    send(poll);
}

function fill(count) {
    for (let i = 0; i < count; ++i) host.__crossbind_called(page, 1, i);
}

function events(count) {
    for (let i = 0; i < count; ++i) host.__crossbind_event('tick', String(i), false, page);
}

function run(prefix, count) {
    start();
    fill(prefix);
    const begin = now();
    events(count);
    const queued = now();
    const answer = send(add);
    const answered = now();
    const text = send(poll);
    const drained = now();
    if (JSON.parse(answer)[1] !== 42) throw Error('Incorrect answer ' + answer);
    const [error, entries] = JSON.parse(text);
    if (error || entries.length !== prefix + Math.min(1000, count)) throw Error('Queue length');
    for (let i = 0; i < prefix; ++i) {
        const [kind, id, args] = entries[i];
        if (kind !== 'cb' || id !== 1 || args[0] !== i) throw Error('Callback order');
    }
    for (let i = prefix; i < entries.length; ++i) {
        const [kind, name, value] = entries[i];
        if (kind !== 'event' || name !== 'tick' || value !== count - (entries.length - i)) throw Error('Event order');
    }
    host.__crossbind_gone(page);
    return { enqueue: queued - begin, add: answered - queued, flush: drained - answered };
}

const cases = [[0, 512], [0, 3072], [512, 3072], [4096, 3072], [4096, 0]];
const rows = cases.map(([prefix, count]) => ({ prefix, count, enqueue: [], add: [], flush: [] }));
for (let round = 0; round < 9; ++round) {
    for (let i = 0; i < rows.length; ++i) {
        const row = rows[(round + i) % rows.length];
        const times = run(row.prefix, row.count);
        if (round >= 2) for (const key of Object.keys(times)) row[key].push(times[key]);
    }
}
for (const row of rows) {
    for (const key of ['enqueue', 'add', 'flush']) row[key] = summary(row[key]);
}

// Force collection only outside the latency measurements. No poll is
// outstanding while the simulated consumer is suspended.
function memory() {
    start();
    const heap = host.__benchHeap;
    const samples = [{ pending: 0, heap: heap() }];
    for (const n of [1024, 8192, 32768]) {
        fill(n - samples[samples.length - 1].pending);
        samples.push({ pending: n, heap: heap() });
    }
    events(3072);
    samples.push({ pending: 33768, heap: heap() });
    host.__crossbind_gone(page);
    samples.push({ pending: 0, heap: heap() });
    return samples;
}

function retained(count, width) {
    start();
    const allocated = () => host.__benchHeap().hermes_allocatedBytes;
    const before = allocated();
    if (width === 1) fill(count);
    else {
        for (let i = 0; i < count; i += 8) {
            host.__crossbind_called(page, 1, i, i + 1, i + 2, i + 3, i + 4, i + 5, i + 6, i + 7);
        }
    }
    const queued = allocated();
    host.__crossbind_gone(page);
    const closed = allocated();
    if (![before, queued, closed].every(Number.isFinite)) throw Error('Missing Hermes heap counters');
    return { count, width, queued: queued - before, closed: closed - before };
}

// A long run and alternating callback ids exercise different queue shapes.
// Both must still emit the same individual messages, even at extreme values.
function numericRuns() {
    start();
    const extremes = [0, -100, 0.125, Number.MIN_VALUE, Number.MAX_VALUE, 1e-7, 1e21];
    for (const n of extremes) host.__crossbind_called(page, 3, n);
    const text = send(poll);
    if (text !== JSON.stringify([0, extremes.map(n => ['cb', 3, [n]])])) throw Error('Numeric payload changed');
    const rows = [];
    for (const length of [1, 2, 8, 1024]) {
        const samples = [];
        const n = 4096;
        const id = i => 1 + (Math.floor(i / length) % 2);
        for (let round = 0; round < 15; ++round) {
            const begin = now();
            for (let i = 0; i < n; ++i) host.__crossbind_called(page, id(i), i);
            const result = send(poll);
            const ns = (now() - begin) * 1e6 / n;
            const [error, entries] = JSON.parse(result);
            if (error || entries.length !== n) throw Error('Missing numeric entries');
            for (let i = 0; i < n; ++i) {
                const [kind, target, args] = entries[i];
                if (kind !== 'cb' || target !== id(i) || args.length !== 1 || args[0] !== i) throw Error('Misrouted value');
            }
            if (round >= 3) samples.push(ns);
        }
        rows.push({ length, ns: summary(samples) });
    }
    host.__crossbind_gone(page);
    return rows;
}

const runs = numericRuns();
const windows = [];
for (const count of [1024, 2048, 4096, 8192, 32768]) {
    for (const width of [1, 8]) windows.push(retained(count, width));
}
host.__benchReport = JSON.stringify({ ms: rows, memory: memory(), windows, runs });
