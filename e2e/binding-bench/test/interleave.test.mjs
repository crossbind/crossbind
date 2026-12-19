import assert from 'node:assert/strict';
import test from 'node:test';
import { checkInterleave, interleave, interleaveTrial } from '../src/interleave.mjs';
import { frameBudget, slotBudget } from '../src/frame-budget.mjs';

function fixture(cost = 300) {
    const sizes = [];
    const held = new Set();
    const offsets = [];
    let sent = 0;
    return {
        sizes, held, offsets,
        benchTimedEmit(fn, start, count) {
            sizes.push(count);
            sent = start + count;
            held.add(fn);
            // Alternate an early reply and one that follows its callbacks.
            const early = sizes.length % 2 === 1;
            return new Promise(resolve => {
                if (early) resolve(cost * count);
                setImmediate(() => {
                    for (let i = 0; i < count; ++i) fn(start + i);
                    if (!early) resolve(cost * count);
                });
            });
        },
        async benchTimedEmit8(fn, start, count) {
            sizes.push(count);
            sent = start + count;
            held.add(fn);
            await new Promise(resolve => setImmediate(resolve));
            for (let i = start; i < start + count; i += 8) fn(i, i + 1, i + 2, i + 3, i + 4, i + 5, i + 6, i + 7);
            return cost * count;
        },
        async benchAdd(a, b) {
            offsets.push(sent);
            return a + b;
        },
        async releaseCallback(fn) {
            return held.delete(fn);
        },
    };
}

test('submits four independent probes and limits the number of outstanding blocks', async () => {
    const m = fixture();
    const report = await interleaveTrial(m, ['wide', 8192, 4]);
    assert.deepEqual(m.offsets, [32768, 40960, 49152, 57344]);
    assert.equal(report.high, 32768);
    assert.equal(report.blocks, 8);
    assert.equal(m.held.size, 0);
});

test('draw profiles split at the same four positions and timestamp before probe cleanup', async () => {
    for (const [name, size, slots] of [['serial', 4096, 1], ['two', 4096, 2], ['slots', 4096, 2], ['budget', 2048, 2]]) {
        for (const width of [1, 8]) {
            const m = fixture(100);
            const add = m.benchAdd;
            let finishProbe;
            m.benchAdd = (a, b) => {
                const result = add(a, b);
                if (a !== 3) return result;
                return new Promise(resolve => { finishProbe = () => resolve(result); });
            };
            let completed = 0;
            const budget = name === 'slots' ? slotBudget(120) : undefined;
            await interleaveTrial(m, [name, size, slots, width], budget, start => {
                assert.ok(start <= performance.now());
                assert.equal(m.held.size, 1);
                assert.equal(m.sizes.reduce((a, b) => a + b), 65536);
                assert.deepEqual(m.offsets, [8192, 40960, 49152, 57344]);
                ++completed;
                finishProbe();
            });
            assert.equal(completed, 1);
            assert.equal(m.held.size, 0);
        }
    }
});

test('without another frame the soft budget drains two slots in order even when replies race callbacks', async () => {
    for (const width of [1, 8]) {
        const m = fixture();
        const budget = frameBudget(120, 0.25, true);
        const result = await interleaveTrial(m, ['soft', 2048, 2, width], budget);
        assert.deepEqual(m.sizes.slice(0, 2), [2048, 2048]);
        assert.deepEqual(m.sizes.slice(2), Array(60).fill(1024));
        assert.equal(result.high, 4096);
        assert.equal(budget.stats.spill, 60);
        assert.equal(budget.stats.yields, 0);
        assert.equal(m.held.size, 0);
        assert.deepEqual(m.offsets, [4096, 40960, 49152, 57344]);
    }
});

test('a measured budget shrinks and grows between the supported block sizes', async () => {
    for (const [cost, bound] of [[100, 8192], [1600, 1024]]) {
        const m = fixture(cost);
        const result = await interleaveTrial(m, ['budget', 2048, 2]);
        assert.deepEqual(m.sizes.slice(0, 2), [2048, 2048]);
        assert.ok(m.sizes.includes(bound));
        assert.ok(m.sizes.every(n => n >= 1024 && n <= 8192));
        assert.equal(m.sizes.reduce((a, b) => a + b), 65536);
        assert.ok(Math.abs(result.native - 65536 * cost / 1e6) < 1e-6);
        assert.equal(m.held.size, 0);
    }
});

test('the full run retains all probes and rejects missing or corrupted rows', async () => {
    const m = fixture();
    const report = await interleave(m);
    checkInterleave(report);
    assert.equal(m.held.size, 0);
    assert.deepEqual(report.rows.map(r => r.width), [1, 8, 1, 8, 1, 8, 1, 8, 1, 8]);
    report.rows[1].width = 1;
    assert.throws(() => checkInterleave(report), /Missing interleave/);
    report.rows[1].width = 8;
    report.rows[2].samples[1].timings.pop();
    assert.throws(() => checkInterleave(report), /Invalid interleave/);
    report.rows[0].samples.pop();
    assert.throws(() => checkInterleave(report), /Missing interleave/);
});

test('a failed probe or invalid native timer does not retain the callback', async () => {
    for (const cost of [100, NaN]) {
        const m = fixture(cost);
        if (cost === 100) m.benchAdd = async () => { throw Error('Probe failed'); };
        await assert.rejects(interleaveTrial(m, ['two', 4096, 2]), /Probe failed|Invalid native clock/);
        assert.equal(m.held.size, 0);
    }
});

test('an out-of-order value in an eight-argument callback fails and releases the original function', async () => {
    const m = fixture();
    m.benchTimedEmit8 = async (fn, start, count) => {
        m.held.add(fn);
        for (let i = start; i < start + count; i += 8) fn(i, i + 1, i + 2, i + 3, i + 4, i + 5, i + 7, i + 6);
        return count;
    };
    await assert.rejects(interleaveTrial(m, ['two', 4096, 2, 8]), /Wrong callback sequence/);
    assert.equal(m.held.size, 0);
});

test('cleanup errors surface on success and preserve a failed measurement', async () => {
    const profile = ['two', 4096, 2];
    for (const cost of [100, NaN]) {
        const m = fixture(cost);
        m.releaseCallback = async () => { throw Error('Release failed'); };
        await assert.rejects(interleaveTrial(m, profile), cost === 100 ? /Release failed/ : /Invalid native clock/);
    }
    const m = fixture();
    m.releaseCallback = async () => false;
    await assert.rejects(interleaveTrial(m, profile), /Callback not released/);
});
