import assert from 'node:assert/strict';
import test from 'node:test';
import { javascript, run, summary, sweep } from '../src/measure.mjs';

const options = { samples: 3, sizes: [4], localBatch: 4 };

test('uses nearest ranks without changing sample order', () => {
    assert.deepEqual(summary([22, 2, 4]), { p50: 4, p95: 22, samples: [22, 2, 4] });
    for (const invalid of [[], [-1], [Infinity], [NaN]]) assert.throws(() => summary(invalid));
});

test('tracks sync calls, matching checksum, reference lifetime and stage times', async () => {
    let tick = 0, released = 0;
    const module = { ...javascript,
        allocBuffer: n => ({ bytes: new Uint8Array(n), delete() { released++; } }),
        benchTimedSum(buffer, count, expected) {
            assert.equal(javascript.benchSum(buffer), expected);
            assert.equal(count, 4);
            return 2100;
        },
    };
    const report = await run('local', () => module, { ...options, now: () => ++tick });
    assert.equal(report.modes.error, 'throw');
    assert.equal(report.modes.callback, 'sync');
    assert.equal(report.modes.field, 'sync');
    assert.equal(report.modes.reentry, 'sync');
    assert.equal(report.modes.promiseAdd, 'promise');
    assert.equal(report.timings.add.p50, 250);
    assert.deepEqual(report.traces.map(x => x.id), [1, 2, 3]);
    assert.equal(report.traces[0].residualUs, -100);
    assert.equal(report.traces[0].totalUs, 6000);
    assert.equal(released, 4);
});

test('detects remote return types and rejection versus a sync throw', async () => {
    const module = Object.fromEntries(Object.keys(javascript).map(key => [
        key, async (...args) => javascript[key](...args),
    ]));
    module.BenchCounter = class {
        constructor(seed) {
            const counter = new javascript.BenchCounter(seed);
            return Promise.resolve({
                get value() { return Promise.resolve(counter.value); },
                set value(input) { counter.value = input; },
                increment: async step => counter.increment(step),
                async delete() {},
            });
        }
    };
    const report = await run('remote', async () => module, { ...options, remote: true });
    assert.equal(report.modes.method, 'promise');
    assert.equal(report.modes.field, 'promise');
    assert.equal(report.modes.reentry, undefined);
    assert.equal(report.modes.error, 'rejection');
    assert.equal(report.modes.callback, undefined);
    await assert.rejects(run('bad', () => module, options), /first add/);
});

test('rejects invalid sizes and corrupt data and still releases the allocation', async () => {
    let released = 0;
    const module = { ...javascript,
        allocBuffer: n => ({ bytes: new Uint8Array(n), delete() { released++; } }),
        writeBuffer() {},
    };
    await assert.rejects(run('bad', () => module, { ...options, sizes: [-1] }), /Invalid size/);
    await assert.rejects(run('bad', () => module, options), /sum-4/);
    assert.equal(released, 1);
});

test('checks offsets, copied output and empty buffers', async () => {
    const rows = await sweep(javascript, [0, 1, 16384]);
    assert.deepEqual(rows.map(r => r.bytes), [0, 1, 16384]);
    await assert.rejects(sweep({ ...javascript, readBuffer: buffer => buffer.bytes }, [64]), /ownership/);
    await assert.rejects(sweep({ ...javascript, async writeBuffer(...args) {
        await Promise.resolve();
        javascript.writeBuffer(...args);
    } }, [64]), /write snapshot/);
    await assert.rejects(sweep(javascript, [8388609]), /Invalid sweep size/);
});
