import assert from 'node:assert/strict';
import test from 'node:test';
import { checkStages, clockRange, inputStages, traceInput } from '../src/input-stages.mjs';

const precise = () => [5, 105, 5];
const sample = () => ({
    origin: 104, edit: 1, answer: 11, draw: 12, normal: 8, asynchronous: 1.5,
    page: { arrival: 7, dispatch: 9, post: 10 },
});

test('clock bounds use both ends of the run and reject incompatible readings', () => {
    const range = clockRange([[0, 100, 3], [4, 106, 6]]);
    assert.equal(range.offset, 100);
    assert.ok(Math.abs(range.uncertainty - 0.2) < 1e-9);
    for (const readings of [[], [[2, 101, 1]], [[1, NaN, 3]], [precise(), [4, 115, 6]]]) {
        assert.throws(() => clockRange(readings), /clock/);
    }
});

test('the page and both crossings add up to the local round trip, excluding the editor', () => {
    const range = clockRange([precise()]);
    const row = sample();
    assert.deepEqual(inputStages(row, range), {
        outbound: 2, dispatch: 2, submit: 1, inbound: 5, total: 10, normal: 7, asynchronous: 0.5,
    });
    row.normal = -1;
    row.page.arrival = 4.9;
    const partial = inputStages(row, range);
    assert.equal(partial.normal, null);
    assert.ok(partial.outbound < 0);
    row.page.arrival = 4;
    assert.throws(() => inputStages(row, range), /outside/);
    row.page.arrival = 9.2;
    assert.throws(() => inputStages(row, range), /Invalid/);
});

test('the trace is scoped to a single run and never retains a port envelope', async () => {
    let message;
    const calls = [];
    const proto = { postMessage(data) { calls.push(data); } };
    const port = Object.create(proto);
    const receive = () => message(7);
    port.onmessage = receive;
    const invoke = async (name, options, listener) => {
        if (options.action === 'clock') return 105;
        assert.equal(options.trace, true);
        message = listener.onMessage;
        port.onmessage({ data: '5|[0,[["msg",2,7]]]' });
        return sample();
    };
    const report = await traceInput(invoke, port, async traced => {
        const row = await traced('benchprobe.input', { action: 'start' }, {
            onMessage(id) {
                assert.equal(id, 7);
                port.postMessage('6|m|private["app",7,["benchprobe.input"],[{"action":"ack"}]]');
            },
        });
        return { rows: [{ samples: [row] }] };
    }, () => 5);
    assert.equal(calls.length, 1);
    assert.equal(JSON.stringify(report).includes('private'), false);
    assert.deepEqual(report.rows[0].samples[0].page, { arrival: 5, dispatch: 5, post: 5 });
    assert.equal(checkStages(report).offset, 100);
    report.clocks.after.pop();
    assert.throws(() => checkStages(report), /Missing clock/);
    assert.equal(port.onmessage, receive);
    assert.equal(Object.hasOwn(port, 'postMessage'), false);
    port.postMessage = proto.postMessage;
    await assert.rejects(traceInput(invoke, port, () => { throw Error('Stopped'); }), /Stopped/);
    assert.equal(port.postMessage, proto.postMessage);
    assert.equal(port.onmessage, receive);
});

test('a second edit cannot borrow a missing time from an earlier message or an unrelated reply', async () => {
    const port = { onmessage() {}, postMessage() {} };
    let id = 0;
    const invoke = async (_, options, listener) => {
        if (options.action === 'clock') return 105;
        ++id;
        port.onmessage({ data: new ArrayBuffer(4) });
        port.onmessage({ data: '7|[0,[["numbers",3,[1,2]]]]' });
        if (id === 1) port.onmessage({ data: '8|[0,[["msg",3,1]]]' });
        listener.onMessage(id);
        return sample();
    };
    const report = await traceInput(invoke, port, async traced => {
        const samples = [];
        for (let i = 0; i < 2; i++) {
            samples.push(await traced('benchprobe.input', { action: 'start' }, {
                onMessage() {
                    port.postMessage('9|m|["app",1,["benchprobe.input"],[{"action":"ack"}]]');
                },
            }));
        }
        return { rows: [{ samples }] };
    }, () => 5);
    assert.equal(report.rows[0].samples[0].page.arrival, 5);
    assert.equal(report.rows[0].samples[1].page.arrival, undefined);
    assert.throws(() => checkStages(report), /Invalid input stage/);
});

test('queue stages follow watch and start ids, excluding other pushes, cancels and edits', async () => {
    let time = 5;
    const port = { onmessage() {}, postMessage() {} };
    const send = (id, action, edit) => port.postMessage('1|m|private' +
        JSON.stringify(['app', id, ['benchprobe.queue'], [{ generation: 1, action, id: edit }, 0]]));
    const invoke = async (_, options, listener) => {
        if (options.action === 'clock') return time + 100;
        if (options.action === 'watch') return send(3, 'watch');
        assert.equal(options.queueClock, true);
        assert.equal(options.trace, undefined);
        send(4, 'start');
        port.onmessage({ data: '2|[0,[["msg",40,1]]]' });
        time = 6;
        port.onmessage({ data: '8|[0,[["msg",4,2]]]' });
        time = 7;
        listener.onMessage(2);
        return { id: 2, origin: 104, edit: 1, answer: 11, draw: 12 };
    };
    const report = await traceInput(invoke, port, async traced => {
        await traced('benchprobe.queue', { action: 'watch' });
        const row = await traced('benchprobe.queue', { action: 'start' }, {
            onMessage(id) {
                time = 8;
                port.postMessage('3|m|private["cancel",3,[],[0]]');
                time = 9;
                send(5, 'mark', id);
                time = 10;
                send(6, 'ack', id);
                time = 11;
                port.postMessage('6|m|private["cancel",30,[],[0]]');
                send(7, 'mark', 20);
                send(8, 'ack', 20);
            },
        });
        row.queue = { cancelled: 6, marked: 8 };
        return { rows: [{ samples: [row] }] };
    }, () => time);
    const row = report.rows[0].samples[0];
    const range = checkStages(report);
    assert.deepEqual(row.page, { arrival: 6, dispatch: 7, cancel: 8, mark: 9, post: 10 });
    assert.equal(JSON.stringify(report).includes('private'), false);
    assert.deepEqual(inputStages(row, range), { outbound: 1, dispatch: 1, submit: 3, inbound: 5, total: 10,
        dispatchToCancel: 1, cancelToMark: 1, markToAck: 1, cancelInbound: 2, markInbound: 3 });
    for (const patch of [{ cancel: undefined }, { mark: NaN }, { mark: 7 }, { cancel: 6 }, { mark: 11 }]) {
        assert.throws(() => inputStages({ ...row, page: { ...row.page, ...patch } }, range), /Invalid queue/);
    }
    row.queue.cancelled = 3;
    assert.throws(() => checkStages(report), /outside calibrated/);
});

test('negative durations beyond the clock uncertainty and impossible marker times fail', () => {
    const range = clockRange([precise()]);
    for (const patch of [{ normal: 13 }, { asynchronous: 0 }, { draw: 10 }, { origin: 0 }]) {
        assert.throws(() => inputStages({ ...sample(), ...patch }, range), /Invalid input stage/);
    }
    const row = sample();
    row.page.post = 16;
    assert.throws(() => inputStages(row, range), /outside/);
});
