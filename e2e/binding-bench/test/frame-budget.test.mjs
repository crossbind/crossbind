import assert from 'node:assert/strict';
import test from 'node:test';
import { frameBudget, slotBudget } from '../src/frame-budget.mjs';
import { interleaveTrial } from '../src/interleave.mjs';
import { drawReport } from '../src/draw-report.mjs';
import { checkQueueInput, measureQueueInput } from '../src/queue-input.mjs';
import { checkDrawInput, checkFlowInput, checkInput, measureDrawInput, measureFlowInput, measureInput } from '../src/input.mjs';

test('two producers share a non-accumulating allowance and charge late replies to the issuing frame', async () => {
    const budget = frameBudget(120, 0.25);
    const a = budget.reserve();
    const b = budget.reserve();
    assert.deepEqual([a.size, b.size], [2048, 2048]);
    assert.equal(budget.reserve(), null);
    const pending = budget.wait();
    assert.equal(budget.wait(), pending);
    budget.advance();
    await pending;
    budget.advance();
    budget.observe(a, a.size, 3);
    budget.observe(b, b.size, 3);
    assert.equal(budget.stats.over, 1);
    assert.equal(budget.stats.peak, 6);
    assert.equal(budget.stats.yields, 1);
    assert.equal(budget.reserve().size, 1024);
    assert.equal(budget.reserve().size, 1024);
    assert.equal(budget.reserve(), null);
    budget.close();
    assert.throws(() => budget.reserve(), /closed/);
});

test('an expensive minimum block can make progress and a suspended producer can close', async () => {
    for (const hz of [0, NaN, Infinity]) assert.throws(() => frameBudget(hz, 0.25));
    const budget = frameBudget(60, 0.5);
    const first = budget.reserve();
    budget.observe(first, first.size, 180);
    assert.equal(budget.reserve(), null);
    budget.advance();
    assert.equal(budget.reserve().size, 1024);
    assert.equal(budget.reserve(), null);
    const waiting = budget.wait();
    budget.close();
    await waiting;
    assert.throws(() => budget.reserve(), /closed/);
});

function binding() {
    let calls = 0;
    let released = 0;
    function emitter(width) {
        return async (fn, start, count) => {
            ++calls;
            for (let i = start; i < start + count; i += width) {
                if (width === 1) fn(i);
                else fn(i, i + 1, i + 2, i + 3, i + 4, i + 5, i + 6, i + 7);
            }
            return count * 400;
        };
    }
    return {
        benchTimedEmit: emitter(1), benchTimedEmit8: emitter(8),
        benchAdd: async (a, b) => a + b,
        releaseCallback: async () => { ++released; return true; },
        counts: () => [calls, released],
    };
}

test('a blocked producer is released when its frame source disappears', async () => {
    const m = binding();
    const b = frameBudget(120, 0.25);
    const work = interleaveTrial(m, ['quarter', 2048, 2], b);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(b.stats.yields, 1);
    b.close();
    await assert.rejects(work, /closed/);
    assert.deepEqual(m.counts(), [2, 1]);
});

function mockFrames(t) {
    const original = Object.getOwnPropertyDescriptors(globalThis);
    for (const [key, value] of Object.entries({
        document: { hidden: false, addEventListener() {}, removeEventListener() {} },
        requestAnimationFrame: fn => setImmediate(fn), cancelAnimationFrame: clearImmediate,
    })) {
        Object.defineProperty(globalThis, key, { configurable: true, value });
        t.after(() => {
            if (original[key]) Object.defineProperty(globalThis, key, original[key]);
            else delete globalThis[key];
        });
    }
}

test('draw traces keep native signals separate from the WebView transfer boundary', async t => {
    mockFrames(t);
    let id = 0;
    let mounted = false;
    const report = await measureDrawInput(async (_, options, listener) => {
        if (options.action === 'mount') mounted = options.trackDraw;
        if (options.action === 'unmount') mounted = false;
        if (options.action === 'state') return { visible: true, hz: 120 };
        if (options.action !== 'start') return;
        assert.equal(mounted, true);
        listener.onMessage(++id);
        return { id, late: 0, edit: 1, first: 2, answer: 4, draw: 5, paints: [2, 3, 5], signals: [1.5, 4.5] };
    }, binding());
    assert.equal(mounted, false);
    checkDrawInput(report);
    assert.throws(() => checkFlowInput(report, true), /Unexpected draw/);
    const run = { target: 'app', platform: 'macos', visibility: ['visible'], input: report };
    const next = structuredClone(run);
    for (const s of next.input.rows[0].samples) {
        s.answer = 1.5;
        s.paints = [5];
        s.first = 5;
    }
    const summary = drawReport([run, next], true);
    assert.equal(summary.rows[0].count, 36);
    assert.equal(summary.rows[0].firstDraw, 18);
    assert.deepEqual(summary.rows[0].ackMs, { median: 1.75, p95: 3 });
    assert.deepEqual(summary.rows[0].lateAckMs, { median: 2, p95: 2 });
    assert.deepEqual(summary.rows[0].redrawMs, { median: 3, p95: 3 });
    assert.deepEqual(summary.rows[0].signalsBeforeAck, { median: 0.5, p95: 1 });
    assert.equal(summary.rows[0].beforeNextRAF, undefined);
    assert.equal(summary.rows[1].beforeNextRAF, 36);
    assert.throws(() => drawReport([], true), /Missing/);
    assert.throws(() => drawReport([run, { ...next, platform: 'ios' }], true), /Incompatible/);
    next.input.state.hz = 60;
    assert.throws(() => drawReport([run, next], true), /Incompatible/);
    const phone = structuredClone(run);
    phone.platform = 'ios';
    phone.input.state.requestedHz = 120;
    for (const row of phone.input.rows) {
        for (const sample of row.samples) sample.cadence = [[0, 16], [16, 8], [16, 16]];
    }
    const link = drawReport([phone], true).rows[0].link;
    assert.equal(link.intervals, 36);
    assert.equal(link.overBudget, 36);
    assert.equal(link.late, 18);
    assert.equal(link.gapMs.median, 16);
    const other = structuredClone(phone);
    other.input.state.requestedHz = 60;
    assert.throws(() => drawReport([phone, other], true), /Incompatible/);
    other.input.state.requestedHz = 0;
    assert.throws(() => drawReport([other], true), /Unexpected link/);
    for (const bad of [undefined, [], [[9, 8], [8, 8]], [[0, 8], [0, 8]], [[0, 8], [8, NaN]]]) {
        phone.input.rows[0].samples[0].cadence = bad;
        assert.throws(() => drawReport([phone], true), /link sample/);
    }
    const idle = report.rows[0].samples[0];
    assert.equal(idle.transferFrame, undefined);
    const samples = report.rows[1].samples;
    const original = samples[0];
    assert.equal(original.transferFrame.ticks, 0);
    idle.transferFrame = original.transferFrame;
    assert.throws(() => checkDrawInput(report), /idle transfer/);
    delete idle.transferFrame;
    // A rounded timestamp cannot tell which side of a tick the last reply reached.
    const boundary = { ...original, frames: [10, 10], transfer: 9, paints: [5], first: 5, signals: [] };
    for (const ticks of [0, 1]) {
        samples[0] = { ...boundary, transferFrame: { offset: 1, ticks } };
        checkDrawInput(report);
    }
    for (const patch of [{ paints: [] }, { paints: [2, 4.1, 5] }, { paints: [3, 5] }, { paints: [2, 4] },
        { signals: [0.9] }, { signals: [5, 4] }, { signals: [6] }, { signals: [NaN] },
        { transferFrame: undefined }, { transferFrame: { offset: 1, ticks: 2 } },
        { transferFrame: { offset: 2, ticks: 0 } }, { transferFrame: { offset: 0, ticks: 1 } }]) {
        samples[0] = { ...original, frames: [10, 10], transfer: 9, transferFrame: { offset: 1, ticks: 0 }, ...patch };
        assert.throws(() => checkDrawInput(report), /draw trace|transfer frame/);
    }
});

test('the draw control observes a transfer across ticks without starting a native clock', async t => {
    mockFrames(t);
    const m = binding();
    const emit = m.benchTimedEmit;
    m.benchTimedEmit = async (...args) => {
        await new Promise(resolve => setImmediate(resolve));
        return emit(...args);
    };
    let id = 0;
    const report = await measureDrawInput(async (_, options, listener) => {
        if (options.action === 'mount') assert.deepEqual(options, { action: 'mount', trackDraw: true, signals: false });
        if (options.action === 'state') return { visible: true, hz: 60 };
        if (options.action !== 'start') return;
        listener.onMessage(++id);
        return { id, late: 0, edit: 1, first: 2, answer: 1.5, draw: 2, paints: [2] };
    }, m, false);
    checkDrawInput(report, false);
    const control = drawReport([{ platform: 'android', target: 'app', visibility: ['visible'], input: report }], false);
    assert.equal(control.rows[1].beforeNextRAF, 0);
    assert.equal(control.rows[1].signalsBeforeAck, undefined);
    assert.equal(control.rows[1].lateAckMs, null);
    assert.throws(() => checkDrawInput(report), /draw trace/);
    const serial = report.rows.find(row => row.name === 'serial' && row.width === 1);
    assert.ok(serial.samples.every(s => s.transferFrame.ticks > 0));
    serial.samples[0].signals = [];
    assert.throws(() => checkDrawInput(report, false), /draw trace/);
});

function queueEditor(fault) {
    let generation = 0;
    let editor;
    let id = 0;
    let reads = 0;
    const events = [];
    const invoke = async (name, options, listener) => {
        assert.equal(name, 'benchprobe.queue');
        const { action } = options;
        if (action === 'mount') {
            assert.equal(editor, undefined);
            editor = { watching: false };
            return ++generation;
        }
        if (options.generation !== generation) {
            if (fault === 'accept stale ' + action) return;
            throw Error('Stale editor');
        }
        if (action === 'unmount') {
            editor = undefined;
            return;
        }
        if (action === 'state') {
            if (generation === 3) ++reads;
            const inverted = (fault === 'early cancel' && reads === 33) || (fault === 'late cancel' && reads === 34);
            return { visible: true, hz: 60, watching: inverted ? !editor.watching : editor.watching };
        }
        if (action === 'watch') {
            const target = editor;
            target.watching = true;
            return new Promise((_, reject) => listener.signal.addEventListener('abort', () => {
                events.push('cancel');
                if (fault === 'wrong target') editor.watching = false;
                else if (fault !== 'miss cancel' || generation !== 3) target.watching = false;
                reject(listener.signal.reason);
            }));
        }
        if (action === 'start') {
            assert.equal(editor.watching, true);
            listener.onMessage(++id);
            // No asynchronous gap may serialize submissions artificially.
            assert.deepEqual(events.splice(0), ['cancel', 'mark', 'ack', 'follow']);
            return { id, late: 0, edit: 1, first: 2, answer: 4, draw: 5, paints: [2, 5] };
        }
        assert.equal(options.id, id);
        events.push(action);
        if (action === 'follow') return { id, cancelled: 2, marked: 3, followed: 6 };
    };
    return { invoke, removed: () => editor === undefined, reads: () => reads };
}

test('queue reports validate every edit and keep the normal command separate from the acknowledgement', async t => {
    mockFrames(t);
    const app = queueEditor();
    const input = await measureQueueInput(app.invoke, binding());
    assert.ok(app.removed());
    assert.equal(app.reads(), 65);
    const run = { platform: 'android', visibility: ['visible'], target: 'app', input };
    const row = drawReport([run], false, true).rows[0];
    assert.equal(row.followUpMs.median, 5);
    assert.equal(row.ackToFollowUpMs.median, 2);
    assert.equal(row.cancelMs.median, 1);
    assert.equal(row.cancelToMarkMs.median, 1);
    assert.equal(row.markToAckMs.median, 1);
    const traced = structuredClone(run);
    traced.input.clocks = {};
    assert.throws(() => drawReport([run, traced], false, true), /Incompatible queue tracing/);
    assert.throws(() => drawReport([run], false), /queue input profile/);
    assert.throws(() => drawReport([run], true, true), /queue input mode/);
    const sample = input.rows.at(-1).samples.at(-1);
    const original = sample.queue;
    for (const patch of [{ id: 0 }, { cancelled: 0 }, { marked: 1.5 }, { marked: 5 }, { followed: 3 }, { followed: NaN }]) {
        sample.queue = { ...original, ...patch };
        assert.throws(() => checkQueueInput(input), /follow-up order/);
    }
    delete sample.queue;
    assert.throws(() => checkQueueInput(input), /queue input profile/);
});

test('traced queue runs use independent clock calibrations and preserve ambiguous arrivals', async t => {
    mockFrames(t);
    const input = await measureQueueInput(queueEditor().invoke, binding());
    const runs = [100, 200].map(offset => {
        const readings = Array.from({ length: 40 }, () => [5, 5 + offset, 5]);
        const data = structuredClone(input);
        data.clocks = { before: readings, after: readings };
        for (const row of data.rows) for (const s of row.samples) {
            s.origin = offset + 10;
            s.page = { arrival: 11.5, dispatch: 11.7, cancel: 12, mark: 12.5, post: 13 };
        }
        return { platform: 'android', target: 'app', visibility: ['visible'], input: data };
    });
    const summary = drawReport(runs, false, true);
    const { count, timing } = summary.rows[0];
    assert.equal(summary.traced, true);
    assert.ok(Math.abs(summary.maxUncertaintyMs - 0.2) < 1e-8);
    assert.equal(timing.ms.outbound.median, 0.5);
    assert.equal(timing.ms.inbound.p95, 1);
    assert.equal(timing.missed.arrival.beforeDraw, count);
    assert.equal(timing.missed.cancel.uncertain, count);
    assert.equal(timing.missed.post.afterDraw, count);
    delete runs[0].input.clocks;
    assert.throws(() => drawReport([runs[0]], false, true), /Missing queue clock/);
});

test('queue reports locate missed first draws without guessing the order of tied events', async t => {
    mockFrames(t);
    const input = await measureQueueInput(queueEditor().invoke, binding());
    const run = { platform: 'android', visibility: ['visible'], target: 'app', input };
    const samples = input.rows[0].samples;
    for (const sample of samples) Object.assign(sample, { first: 5, paints: [5] });
    const times = [1.5, 2, 2.5, 3, 3.5, 4];
    for (const [i, first] of times.entries()) Object.assign(samples[i], { first, paints: [first, 5] });
    const [mixed, tied] = drawReport([run, run], false, true).rows;
    assert.equal(mixed.firstDraw, mixed.count - 2 * times.length);
    assert.deepEqual(mixed.missedFirstDraw, { beforeCancel: 2, cancelToMark: 2, markToAck: 4, tied: 4 });
    assert.equal(tied.missedFirstDraw.tied, tied.count);
    assert.equal(tied.firstDraw, 0);
});

test('queue reports separate probe positions and do not pool older recordings without timing data', async t => {
    mockFrames(t);
    const input = await measureQueueInput(queueEditor().invoke, binding());
    const run = { platform: 'android', visibility: ['visible'], target: 'app', input };
    assert.equal(checkQueueInput(input), true);
    assert.equal(input.rows[0].samples[0].producer, undefined);
    const row = input.rows[1];
    for (const sample of row.samples) {
        assert.equal(sample.producer.probes.length, 4);
        for (const [i, p] of sample.producer.probes.entries()) {
            p.elapsed = i * 2;
            p.waiting = i * 8;
        }
    }
    const report = drawReport([run], false, true);
    assert.equal(report.rows[0].probes, undefined);
    assert.deepEqual(report.rows[1].probes.map(p => p.submittedValues), [8192, 40960, 49152, 57344]);
    assert.deepEqual(report.rows[1].probes.map(p => p.elapsedMs.p95), [0, 2, 4, 6]);
    assert.deepEqual(report.rows[1].probes.map(p => p.waitingValues.median), [0, 8, 16, 24]);
    const old = structuredClone(run);
    for (const r of old.input.rows.slice(1)) for (const s of r.samples) delete s.producer.probes;
    assert.equal(checkQueueInput(old.input), false);
    assert.equal(drawReport([old], false, true).rows[1].probes, undefined);
    assert.throws(() => drawReport([old, run], false, true), /Incompatible queue probes/);
    const producer = row.samples.at(-1).producer;
    const original = producer.probes;
    for (const patch of [{ elapsed: -1 }, { elapsed: NaN }, { waiting: -1 }, { waiting: 1.5 },
        { waiting: producer.high + 1 }]) {
        producer.probes = [{ ...original[0], ...patch }, ...original.slice(1)];
        assert.throws(() => checkQueueInput(input), /Invalid queue probes/);
    }
    producer.probes = original.slice(1);
    assert.throws(() => checkQueueInput(input), /Invalid queue probes/);
    delete producer.probes;
    assert.throws(() => checkQueueInput(input), /Invalid queue probes/);
});

test('queue remount checks reject stale updates and cancellation of the replacement editor', async t => {
    mockFrames(t);
    for (const fault of ['accept stale mark', 'accept stale ack', 'accept stale unmount',
        'wrong target', 'miss cancel', 'early cancel', 'late cancel']) {
        const app = queueEditor(fault);
        await assert.rejects(measureQueueInput(app.invoke, binding()), /Accepted stale|Stale cancellation|Replacement cancellation/);
        assert.ok(app.removed());
    }
});

test('the frame sweep validates both delay ranges, delivery windows and frame counters', async t => {
    mockFrames(t);
    let id = 0;
    const m = binding();
    const report = await measureInput(async (_, options, listener) => {
        if (options.action === 'state') return { visible: true, hz: 120 };
        if (options.action !== 'start') return;
        listener.onMessage(++id);
        return { id, late: 0, edit: 1, first: 2, answer: 2, draw: 3 };
    }, m, true);
    checkInput(report, true);
    assert.equal(m.counts()[1], 200);
    for (const row of report.rows) {
        assert.deepEqual(row.samples.map(s => s.delay).sort((a, b) => a - b),
            [3, 4, 5, 6, 7, 8, 9, 10, 11, 27, 28, 29, 30, 31, 32, 33, 34, 35]);
    }
    const last = report.rows.at(-1).samples.at(-1);
    for (const patch of [{ peak: NaN }, { active: 0 }, { high: 16384 }, { limit: 0 }, { over: 1000 }]) {
        const previous = last.producer;
        last.producer = { ...previous, ...patch };
        assert.throws(() => checkInput(report, true), /measurement/);
        last.producer = previous;
    }
    const fixed = report.rows[1].samples[0].producer;
    const saved = fixed.blocks;
    fixed.blocks = 9;
    assert.throws(() => checkInput(report, true), /producer measurement/);
    fixed.blocks = saved;
    last.producer.peak = 0;
    assert.throws(() => checkInput(report, true), /frame measurement/);
    last.delay = 999;
    assert.throws(() => checkInput(report, true), /delay/);
});

test('the soft limit keeps sending minimum blocks and returns to the measured size next frame', () => {
    const budget = frameBudget(120, 0.25, true);
    assert.equal(budget.reserve().size, 2048);
    assert.equal(budget.reserve().size, 2048);
    const late = budget.reserve();
    assert.equal(late.size, 1024);
    assert.equal(budget.stats.spill, 1);
    assert.equal(budget.stats.yields, 0);
    budget.advance();
    assert.equal(budget.reserve().size, 2048);
    budget.observe(late, late.size, 3);
    assert.equal(budget.stats.over, 1);
    assert.equal(budget.stats.active, 2);
    budget.close();
    assert.throws(() => budget.reserve(), /closed/);
});

test('the flow sweep balances neighbours and rejects a missing, forged or stalled fallback', async t => {
    mockFrames(t);
    let id = 0;
    const m = binding();
    const report = await measureFlowInput(async (_, options, listener) => {
        if (options.action === 'state') return { visible: true, hz: 120 };
        if (options.action !== 'start') return;
        listener.onMessage(++id);
        return { id, late: 0, edit: 1, first: 2, answer: 2, draw: 3 };
    }, m);
    checkFlowInput(report);
    assert.equal(m.counts()[1], 160);
    const pairs = new Map();
    for (let round = 0; round < 18; ++round) {
        const order = report.rows.map((row, i) => ({ i, id: row.samples[round].id })).sort((a, b) => a.id - b.id);
        for (let j = 1; j < order.length; ++j) {
            const key = order[j - 1].i + '/' + order[j].i;
            pairs.set(key, (pairs.get(key) ?? 0) + 1);
        }
    }
    assert.equal(pairs.size, 72);
    assert.ok([...pairs.values()].every(n => n === 2));
    for (const row of report.rows) {
        const positions = row.samples.map(s => (s.id - 1) % 9).sort();
        assert.deepEqual(positions, Array.from({ length: 18 }, (_, i) => Math.floor(i / 2)));
        if (row.name === 'soft') assert.ok(row.samples.every(s => s.producer.spill > 0 && !s.producer.yields));
    }
    const sample = report.rows.at(-1).samples[0];
    const original = sample.producer;
    for (const patch of [{ spill: undefined }, { spill: -1 }, { spill: original.blocks }, { blocks: 16, spill: 1 }, { yields: 1 }]) {
        sample.producer = { ...original, ...patch };
        assert.throws(() => checkFlowInput(report), /soft budget/);
    }
    sample.producer = original;
    sample.id++;
    assert.throws(() => checkFlowInput(report), /Invalid input/);
});

test('a completion or the next frame can reopen a slot without losing a late charge', async () => {
    const b = slotBudget(120);
    const first = b.reserve();
    const second = b.reserve();
    assert.throws(() => b.reserve(), /occupied/);
    b.observe(first, 4096, 2.5);
    assert.equal(b.reserve(), null);
    const last = b.wait();
    b.observe(second, 4096, 2.5);
    await last;
    const single = b.reserve();
    assert.equal(b.stats.single, 1);
    assert.equal(b.reserve(), null);
    const waiting = b.wait();
    b.advance();
    await waiting;
    const pair = b.reserve();
    assert.equal(b.stats.paired, 2);
    b.observe(single, 4096, 3);
    b.observe(pair, 4096, 1);
    assert.equal(b.stats.peak, 8);
    assert.equal(b.stats.over, 1);
    b.close();
    assert.throws(() => b.reserve(), /closed/);
});

test('a failed outstanding block releases the waiting slot and callback once', async () => {
    const b = slotBudget(120);
    const m = binding();
    const emit = m.benchTimedEmit;
    m.benchTimedEmit = async (fn, start, count) => {
        if (start === 0) return emit(fn, start, count);
        await new Promise(resolve => setImmediate(resolve));
        throw Error('Submission failed');
    };
    await assert.rejects(interleaveTrial(m, ['slots', 4096, 2], b), /Submission failed/);
    assert.equal(b.stats.delayed, 1);
    assert.deepEqual(m.counts(), [1, 1]);
    assert.throws(() => b.reserve(), /closed/);
});

test('the window sweep checks the serial control and slot counts separately', async t => {
    mockFrames(t);
    let id = 0;
    const m = binding();
    const report = await measureFlowInput(async (_, options, listener) => {
        if (options.action === 'state') return { visible: true, hz: 120 };
        if (options.action !== 'start') return;
        listener.onMessage(++id);
        return { id, late: 0, edit: 1, first: 2, answer: 2, draw: 3 };
    }, m, true);
    checkFlowInput(report, true);
    assert.throws(() => checkFlowInput(report), /Incomplete/);
    assert.equal(m.counts()[1], 160);
    const dynamic = report.rows.find(r => r.name === 'slots').samples[0];
    const original = dynamic.producer;
    for (const patch of [{ paired: 16 }, { delayed: -1 }, { delayed: 16 }, { single: 16 }, { single: 12, paired: 4 },
        { peak: 0 }, { active: 0 }, { single: NaN }, { limit: 0 }, { blocks: 15 }, { yields: 1 }]) {
        dynamic.producer = { ...original, ...patch };
        assert.throws(() => checkFlowInput(report, true), /measurement/);
    }
    dynamic.producer = original;
    const serial = report.rows.find(r => r.name === 'serial').samples[0];
    assert.equal(serial.producer.blocks, 16);
    serial.producer.delayed = 0;
    assert.throws(() => checkFlowInput(report, true), /Unexpected slot/);
    delete serial.producer.delayed;
    serial.producer.high = 8192;
    assert.throws(() => checkFlowInput(report, true), /producer measurement/);
});
