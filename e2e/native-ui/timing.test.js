import assert from 'node:assert/strict';
import { test } from 'node:test';
import { timingCase, timingMode, traceJobs } from './probes/jobs/timing.js';
import { checkPressure } from './probes/jobs/pressure.js';

test('counts capacity refusals only in the timing profile and still fails malformed results', () => {
    const trial = timingCase(0);
    const rows = ['ok', 'QUEUE_FULL', 'MEMORY_LIMIT'].map(status => [0, 1, 2, 3, status]);
    assert.deepEqual(checkPressure(trial, rows), { ...trial, completed: 1, rejected: 2 });
    assert.throws(() => checkPressure({ ...trial, timing: false }, rows), /QUEUE_FULL/);
    assert.throws(() => checkPressure(trial, rows.slice(1)), /No pressure job/);
    rows[1][4] = 'rejected';
    assert.throws(() => checkPressure(trial, rows), /rejected/);
});

test('both queue limits see each order and the same number of eight-job bursts', () => {
    const orders = new Map();
    for (let index = 0; index < 12; index++) {
        const trial = timingCase(index);
        const key = [trial.concurrency, trial.rotation].join('/');
        orders.set(key, (orders.get(key) ?? 0) + 1);
        const modes = Array.from({ length: 120 }, (_, i) => timingMode(trial, i));
        for (const mode of ['control', 'copy', 'snapshot']) {
            assert.equal(modes.filter(value => value === mode).length, 40);
        }
        for (let i = 0; i < 120; i += 8) assert.equal(new Set(modes.slice(i, i + 8)).size, 1);
    }
    assert.equal(orders.size, 6);
    for (const n of orders.values()) assert.equal(n, 2);
});

// Use the app's Android transport, including its real encoder, dispatch
// microtasks and id lookup. Only the activity at the far end is simulated.
let session = 0;
async function setup(t, now) {
    const requests = [];
    const port = Object.create({
        postMessage(data) {
            if (this.refuse) throw Error('post failed');
            const bytes = data instanceof ArrayBuffer;
            const n = bytes ? new DataView(data).getUint32(0, true) : 0;
            const header = bytes ? new TextDecoder().decode(new Uint8Array(data, 4, n)) : data;
            const id = header.slice(0, header.indexOf('|'));
            requests.push({
                id,
                size: bytes ? data.byteLength - 4 - n : 0,
                answer: result => port.onmessage({ data: id + '|' + JSON.stringify([0, result]) }),
                refuse: () => port.onmessage({ data: id + '|!no capacity' }),
            });
        },
    });
    globalThis.__crossbind_port = Promise.resolve(port);
    globalThis.__crossbind_token = 'test';
    t.after(() => {
        delete globalThis.__crossbind_port;
        delete globalThis.__crossbind_token;
    });
    const { callApp, transport } = await import('../../extensions/app/js/channel.js?timing=' + ++session);
    await transport;
    const host = { app: callApp };
    const receive = port.onmessage;
    const timing = traceJobs(host, now, port);
    t.after(() => timing.restore());
    return { host, port, requests, timing, receive, callApp };
}
const timed = 'jobprobe.timed.run';
const flush = () => new Promise(resolve => setImmediate(resolve));

test('does not double count immediate dispatch or subtract unrelated clocks', async t => {
    const times = [100, 102, 103, 105, 115, 116];
    const { host, requests, timing } = await setup(t, () => times.shift());
    const pending = timing.measure(0, 'copy', () => host.app(timed, { input: new Uint8Array(32768) }));
    await flush();
    requests[0].answer([17, 1, 2, 5]);
    assert.equal(await pending, 17);
    assert.deepEqual(timing.rows[0], [0, 'copy', 16, 2, 0, 3, 2, 1, 2, 5, 1]);
    assert.equal(times.length, 0);
});

test('tracks queue wait, equal-sized frames and reordered replies by port id in submission order', async t => {
    let time = 0;
    const { host, requests, timing } = await setup(t, () => time);
    const slot = Promise.withResolvers();
    const input = new Uint8Array(1024 * 1024);
    const signal = new AbortController().signal;
    const first = timing.measure(0, 'snapshot', () => host.app(timed, { input }, { signal }));
    time = 1;
    const second = timing.measure(1, 'copy', () => host.app.tryInputFrame(timed, input, false));
    time = 2;
    const third = timing.measure(2, 'copy', () => slot.promise.then(() => host.app(timed, { input: input.subarray(3) })));
    time = 3;
    assert.equal(requests.length, 0);
    await Promise.resolve();
    // The fast snapshot allocates id 1 synchronously, but its port post
    // waits behind the first call even when that call has an abort signal.
    assert.deepEqual(requests.map(r => r.id), ['2', '1']);
    time = 4;
    await flush();
    time = 5;
    slot.resolve();
    await flush();
    assert.deepEqual(requests.map(r => r.size), [input.length, input.length, input.length - 3]);
    time = 10;
    requests[2].answer([42, 0.5, 1, 2]);
    assert.equal(await third, 42);
    time = 15;
    requests[1].answer([11, 1, 1, 2]);
    requests[0].answer([12, 1, 1, 3]);
    assert.deepEqual(await Promise.all([first, second]), [12, 11]);
    assert.deepEqual(timing.rows[2], [2, 'copy', 8, 0, 3, 0, 1.5, 0.5, 1, 2, 0]);
    assert.equal(timing.rows[0][5], 3);
    assert.equal(timing.rows[1][5], 2);
});

test('declined fast path, inline calls and controls retain their own replies', async t => {
    let time = 0;
    const { host, port, requests, timing, receive, callApp } = await setup(t, () => time++);
    const input = new Uint8Array(15);
    const small = timing.measure(0, 'copy', () => host.app.tryInputFrame(timed, input, false) ?? host.app(timed, { input }));
    const control = timing.measure(1, 'control', () => host.app('jobprobe.bytes.run', { input: new Uint8Array(16384) }));
    await flush();
    assert.deepEqual(requests.map(r => r.size), [0, 16384]);
    requests[1].answer(123);
    requests[0].answer([9, 0, 0, 0]);
    assert.equal(await small, 9);
    assert.equal(await control, 123);
    assert.equal(timing.rows[1].length, 3);
    timing.restore();
    assert.equal(host.app, callApp);
    assert.equal(port.onmessage, receive);
    assert.equal(Object.hasOwn(port, 'postMessage'), false);
    assert.throws(() => traceJobs(host, Date.now), /Android/);
});

test('propagates transport failures and refuses impossible timings', async t => {
    const { host, port, requests, timing } = await setup(t, () => 1);
    const send = () => timing.measure(0, 'copy', () => host.app(timed, { input: new Uint8Array(16384) }));
    port.refuse = true;
    await assert.rejects(send(), /post failed/);
    port.refuse = false;
    const refused = send();
    await flush();
    requests[0].refuse();
    await assert.rejects(refused, /no capacity/);
    const invalid = send();
    await flush();
    requests[1].answer([1, 0, 0, 5]);
    await assert.rejects(invalid, /Invalid job timing/);
    assert.deepEqual(timing.rows, []);
});
