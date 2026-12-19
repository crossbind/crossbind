import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setImmediate as turn } from 'node:timers/promises';
import { checkPressure, pressureCase, pressureWorkload, queueCase, snapshotCase } from './probes/jobs/pressure.js';

test('compares queued copies and shared snapshots within every block, with one copy per measured burst', async () => {
    for (let i = 0; i < 16; i += 4) {
        const block = Array.from({ length: 4 }, (_, offset) => snapshotCase(i + offset));
        assert.deepEqual(new Set(block.map(({ concurrency, snapshot }) => [concurrency, snapshot].join('/'))),
            new Set(['2/true', '4/true', '2/false', '4/false']));
        for (const trial of block) {
            let time = 0;
            const rows = await pressureWorkload(trial, 120, 30, async index => {
                if (trial.snapshot && index % trial.burst === 0) time += 10;
                return 17;
            }, 17, () => time, async ms => { await turn(); time += ms; });
            assert.equal(checkPressure(trial, rows).completed, 120);
            assert.equal(Math.max(...rows.map(row => row[3])), 8);
            for (const [due, , done] of rows) assert.ok(Math.abs(done - due - (trial.snapshot ? 10 : 0)) < 1e-6);
        }
    }
});

test('queue trials give all eight submissions to the queue and fail on any rejection', () => {
    for (let i = 0; i < 16; i += 4) {
        const block = Array.from({ length: 4 }, (_, offset) => queueCase(i + offset));
        assert.deepEqual(new Set(block.map(({ limit, concurrency }) => [limit, concurrency].join('/'))),
            new Set(['2/', '4/', '0/2', '0/4']));
        for (const trial of block.filter(item => item.concurrency)) {
            const rows = Array.from({ length: 8 }, (_, index) => [150, 150, 160, index + 1, 'ok']);
            assert.equal(checkPressure(trial, rows).completed, 8);
            rows[7][4] = 'MEMORY_LIMIT';
            assert.throws(() => checkPressure(trial, rows), /MEMORY_LIMIT/);
        }
    }
});

test('pressure runs reverse the same four scenarios without changing offered load', async () => {
    const order = Array.from({ length: 8 }, (_, i) => pressureCase(i));
    assert.deepEqual(order.slice(0, 4), [
        { burst: 1, limit: 0 }, { burst: 1, limit: 2 },
        { burst: 8, limit: 0 }, { burst: 8, limit: 2 },
    ]);
    assert.deepEqual(order.slice(4), order.slice(0, 4).reverse());
    for (const trial of order.slice(0, 4)) {
        let time = 0;
        const rows = await pressureWorkload(trial, 120, 30, async () => 17, 17, () => time, async ms => { time += ms; });
        assert.equal(rows.length, 120);
        for (const [i, [due, sent]] of rows.entries()) {
            assert.equal(due, 150 + (i - i % trial.burst) * 1000 / 30);
            assert.equal(sent, due);
        }
        assert.equal(checkPressure(trial, rows).completed, 120);
    }
});

test('burst trials balance every slot limit across positions and preceding limits', () => {
    const pairs = new Set();
    const positions = Array.from({ length: 4 }, () => new Set());
    for (let i = 0; i < 16; i++) {
        const { limit, burst } = pressureCase(i, true);
        assert.equal(burst, 8);
        positions[i % 4].add(limit);
        if (i % 4) pairs.add([pressureCase(i - 1, true).limit, limit].join('/'));
    }
    for (const position of positions) assert.deepEqual(position, new Set([0, 2, 3, 4]));
    assert.equal(pairs.size, 12);
    assert.deepEqual(pressureCase(16, true), pressureCase(0, true));
});

test('a slot is released by whichever job finishes first, preserving deadlines and input order', async () => {
    let time = 0;
    const answers = [];
    const submit = () => new Promise(resolve => answers.push(resolve));
    const trial = { burst: 8, limit: 2 };
    const done = pressureWorkload(trial, 4, 30, submit, 17, () => time, async ms => { time += ms; });
    await turn();
    assert.equal(answers.length, 2);
    time = 165;
    answers[1](17);
    await turn();
    assert.equal(answers.length, 3);
    time = 170;
    answers[2](17);
    await turn();
    assert.equal(answers.length, 4);
    time = 190;
    answers[0](17);
    answers[3](17);
    assert.deepEqual(await done, [
        [150, 150, 190, 1, 'ok'], [150, 150, 165, 2, 'ok'],
        [150, 165, 170, 2, 'ok'], [150, 170, 190, 2, 'ok'],
    ]);
});

test('only the open control can count capacity rejections, without retries or hiding other errors', async () => {
    const trial = { burst: 8, limit: 0 };
    const submit = async value => {
        if (typeof value === 'string') throw new Error(value);
        return value;
    };
    const values = [17, 'QUEUE_FULL', 'MEMORY_LIMIT', 2, 'ok'];
    let calls = 0;
    const rows = await pressureWorkload(trial, values.length, 30, () => submit(values[calls++]), 17, () => 150, async () => {});
    assert.equal(calls, values.length);
    assert.deepEqual(rows.map(row => row[4]), ['ok', 'QUEUE_FULL', 'MEMORY_LIMIT', 'incorrect byte sum', 'rejected']);
    assert.deepEqual(checkPressure(trial, rows.slice(0, 3)), { ...trial, completed: 1, rejected: 2 });
    assert.throws(() => checkPressure({ ...trial, limit: 2 }, rows.slice(0, 2)), /QUEUE_FULL/);
    assert.throws(() => checkPressure(trial, rows), /incorrect byte sum/);
    assert.throws(() => checkPressure(trial, rows.slice(4)), /rejected/);
    assert.throws(() => checkPressure(trial, rows.slice(1, 3)), /No pressure job/);
});

test('an eight-job burst respects a four-slot host when the producer limits admission', async () => {
    for (const limit of [0, 2, 3, 4]) {
        let outstanding = 0, calls = 0;
        const submit = async () => {
            calls++;
            if (outstanding === 4) throw new Error('QUEUE_FULL');
            outstanding++;
            await turn();
            outstanding--;
            return 17;
        };
        const trial = { burst: 8, limit };
        const rows = await pressureWorkload(trial, 8, 30, submit, 17, () => 150, async () => {});
        assert.equal(outstanding, 0);
        assert.equal(calls, 8);
        assert.equal(checkPressure(trial, rows).completed, limit ? 8 : 4);
        assert.equal(Math.max(...rows.map(row => row[3])), limit || 8);
    }
});
