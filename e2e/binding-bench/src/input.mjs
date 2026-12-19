import { frameBudget, frameLimit, slotBudget } from './frame-budget.mjs';
import { interleaveTrial } from './interleave.mjs';

const standard = [
    ['idle', 0, 0, 0],
    ...[['wide', 8192, 4], ['two', 4096, 2], ['small', 2048, 2], ['budget', 2048, 2]]
        .flatMap(profile => [1, 8].map(width => [...profile, width])),
];
const scheduled = [
    standard[0],
    ...[['wide', 8192, 4], ['small', 2048, 2], ['budget', 2048, 2], ['quarter', 2048, 2], ['half', 2048, 2]]
        .flatMap(profile => [1, 8].map(width => [...profile, width])),
];
const flow = [
    standard[0],
    ...[['two', 4096, 2], ['budget', 2048, 2], ['quarter', 2048, 2], ['soft', 2048, 2]]
        .flatMap(profile => [1, 8].map(width => [...profile, width])),
];
const windows = [
    standard[0],
    ...[['two', 4096, 2], ['budget', 2048, 2], ['slots', 4096, 2], ['serial', 4096, 1]]
        .flatMap(profile => [1, 8].map(width => [...profile, width])),
];
const shares = { quarter: 0.25, half: 0.5, soft: 0.25 };
const rounds = 18;
const warm = 2;

export async function inputTrial(invoke, load, delay) {
    let received;
    let ack;
    let error;
    let running = Boolean(load);
    let overlap = false;
    const input = invoke('benchprobe.input', { action: 'start', delay }, {
        onMessage(id) {
            if (received !== undefined) {
                error = Error('Duplicate edit');
                return;
            }
            received = id;
            overlap = running;
            ack = invoke('benchprobe.input', { action: 'ack', id }).catch(cause => { error = cause; });
        },
    });
    const work = load?.().finally(() => { running = false; });
    const [draw, transfer] = await Promise.all([input, work]);
    await ack;
    if (error) throw error;
    if (!ack || received !== draw.id) throw Error('Missing or mismatched edit');
    const sample = { ...draw, overlap, transfer: transfer?.complete ?? 0 };
    if (transfer?.producer) sample.producer = transfer.producer;
    return sample;
}

async function withFrames(invoke, load, delay, budget, trackDraw) {
    const frames = [];
    let frame;
    let timer;
    const timeout = new Promise((_, reject) => {
        timer = setTimeout(() => reject(Error('Stalled input or animation frame')), 5000);
    });
    const tick = () => new Promise(resolve => {
        frame = requestAnimationFrame(() => resolve(performance.now()));
    });
    try {
        let prev = await Promise.race([tick(), timeout]);
        const origin = prev;
        let transferFrame;
        const onTransfer = start => {
            transferFrame = { offset: start - origin, ticks: frames.length };
        };
        let done = false;
        const collect = async () => {
            do {
                const now = await tick();
                frames.push(now - prev);
                prev = now;
                budget?.advance();
            } while (!done);
        };
        const run = trackDraw && load ? () => load(onTransfer) : load;
        const work = inputTrial(invoke, run, delay).finally(() => { done = true; });
        const [sample] = await Promise.race([Promise.all([work, collect()]), timeout]);
        if (transferFrame) sample.transferFrame = transferFrame;
        return { ...sample, frames };
    } finally {
        budget?.close();
        clearTimeout(timer);
        cancelAnimationFrame(frame);
    }
}

function inputDelay(round, paced) {
    return 3 + (round + warm) * 7 % 9 + (paced && round % 2 ? 24 : 0);
}

// A Williams design for the nine flow profiles. Rotate a row and its
// reversal so every ordered pair occurs twice across the 18 scored rounds.
function order(profiles, round) {
    const balanced = profiles === flow || profiles === windows;
    const row = balanced ? [0, 1, 8, 2, 7, 3, 6, 4, 5] : profiles.map((_, i) => i);
    if (balanced && round % 2) row.reverse();
    return row.map(i => (i + round + profiles.length) % profiles.length);
}

export function measureFlowInput(invoke, m, windowed = false) {
    return sweep(invoke, m, windowed ? windows : flow);
}

export function measureDrawInput(invoke, m, signals = true, captureProbes = false) {
    return sweep(invoke, m, windows, { signals, captureProbes });
}

export function measureInput(invoke, m, paced = false) {
    return sweep(invoke, m, paced ? scheduled : standard);
}

async function sweep(invoke, m, profiles, drawOptions) {
    const trackDraw = !!drawOptions;
    const paced = profiles !== standard;
    const command = action => invoke('benchprobe.input', { action });
    if (trackDraw) await invoke('benchprobe.input', { action: 'mount', trackDraw, signals: drawOptions.signals });
    else await command('mount');
    let hidden = false;
    const change = () => { hidden ||= document.hidden; };
    try {
        let state;
        for (let i = 0; i < 25; ++i) {
            state = await command('state');
            if (state.visible && !document.hidden) break;
            await new Promise(resolve => setTimeout(resolve, 80));
        }
        if (!state.visible || document.hidden) {
            throw Error('Input needs a visible window ' + JSON.stringify({ ...state, page: document.visibilityState }));
        }
        document.addEventListener('visibilitychange', change);
        const rows = profiles.map(([name, , , width]) => ({ name, width, samples: [] }));
        for (let round = -warm; round < rounds; ++round) {
            for (const i of order(profiles, round)) {
                const profile = profiles[i];
                const share = shares[profile[0]];
                const budget = profile[0] === 'slots' ? slotBudget(state.hz)
                    : share && frameBudget(state.hz, share, profile[0] === 'soft');
                const emit = onTransfer => interleaveTrial(m, profile, budget, onTransfer);
                const load = i === 0 ? null : !paced ? emit : onTransfer => emit(onTransfer).then(result => {
                    const { complete, blocks, native, high } = result;
                    const producer = { blocks, native, high, ...budget?.stats };
                    if (drawOptions?.captureProbes) producer.probes = result.timings;
                    return { complete, producer };
                });
                const delay = inputDelay(round, paced);
                const sample = await withFrames(invoke, load, delay, budget, trackDraw);
                if (paced) sample.delay = delay;
                if (hidden || document.hidden) throw Error('Input window hidden during trial');
                if (round >= 0) rows[i].samples.push(sample);
            }
        }
        return { state, rows };
    } finally {
        document.removeEventListener('visibilitychange', change);
        await command('unmount');
    }
}

export function checkFlowInput(report, windowed = false) {
    checkSweep(report, windowed ? windows : flow);
}

export function checkDrawInput(report, signals = true, queue = false) {
    checkSweep(report, windows, { signals, queue });
}

export function checkInput(report, paced = false) {
    checkSweep(report, paced ? scheduled : standard);
}

function checkSweep(report, profiles, drawOptions) {
    const paced = profiles !== standard;
    if (!report?.state?.visible || report.rows.length !== profiles.length) throw Error('Missing visible input');
    for (const [i, row] of report.rows.entries()) {
        const [name, , , width] = profiles[i];
        if (row.name !== name || row.width !== width || row.samples.length !== rounds) throw Error('Incomplete input');
        for (const [round, sample] of row.samples.entries()) {
            const { id, late, edit, first, answer, draw, transfer, overlap, frames } = sample;
            if (paced) {
                if (sample.delay !== inputDelay(round, true)) throw Error('Invalid input delay');
                if (i) checkProducer(sample.producer, profiles[i], report.state.hz, frames?.length);
                else if (sample.producer !== undefined) throw Error('Unexpected idle producer');
            }
            const offset = order(profiles, round).indexOf(i);
            if (id !== (round + warm) * profiles.length + offset + 1 || !Number.isFinite(late) ||
                !Array.isArray(frames) || !frames.length || typeof overlap !== 'boolean' ||
                [edit, first, answer, draw, transfer, ...frames].some(t => !Number.isFinite(t) || t < 0) ||
                ('selection' in sample && (!Number.isFinite(sample.selection) || sample.selection < 0 || sample.selection > edit)) ||
                first < edit || answer < edit || draw < first || draw < answer ||
                (i === 0 ? overlap || transfer !== 0 : transfer === 0)) throw Error('Invalid input measurement');
            if (drawOptions) {
                if (drawOptions.queue !== ('queue' in sample)) throw Error('Inconsistent queue input profile');
                checkDraw(sample, drawOptions.signals);
            } else if ('paints' in sample || 'signals' in sample || 'transferFrame' in sample) {
                throw Error('Unexpected draw trace');
            }
        }
    }
}

function checkDraw({ edit, first, answer, draw, paints, signals, frames, transfer, transferFrame }, observeSignals) {
    const ordered = values => Array.isArray(values) && values.every((t, i) =>
        Number.isFinite(t) && t >= (i ? values[i - 1] : edit) && t <= draw);
    if (!ordered(paints) || (observeSignals ? !ordered(signals) : signals !== undefined) ||
        paints[0] !== first || paints.at(-1) !== draw ||
        (paints.length > 1 && paints.at(-2) > answer)) throw Error('Invalid native draw trace');
    if (!transfer) {
        if (transferFrame !== undefined) throw Error('Unexpected idle transfer frame');
        return;
    }
    // Compare only timestamps from the same WebView clock. Rounded clocks
    // can return identical readings on opposite sides of the frame callback.
    const { offset, ticks } = transferFrame ?? {};
    if (!Number.isFinite(offset) || offset < 0 || !Number.isInteger(ticks) || ticks < 0 || ticks >= frames.length) {
        throw Error('Invalid transfer frame');
    }
    const previous = frames.slice(0, ticks).reduce((a, b) => a + b, 0);
    const end = offset + transfer;
    if (end < previous - 1e-6 || end > previous + frames[ticks] + 1e-6) throw Error('Inconsistent transfer frame');
}

function checkProducer(p, [name, initial, slots], hz, frames) {
    const share = shares[name];
    const largest = share ? 4096 : name === 'budget' ? 8192 : initial;
    const smallest = share || name === 'budget' ? 1024 : initial;
    if (!p || !Number.isInteger(p.high) || p.high < smallest || p.high > slots * largest ||
        !Number.isInteger(p.blocks) || p.blocks * largest < 65536 || p.blocks * smallest > 65536 ||
        !Number.isFinite(p.native) || p.native < 0) throw Error('Invalid producer measurement');
    if (name === 'soft') {
        if (!Number.isInteger(p.spill) || p.spill < 0 || p.spill > p.blocks - p.active ||
            p.spill * smallest + (p.blocks - p.spill) * largest < 65536 ||
            p.yields !== 0) throw Error('Invalid soft budget measurement');
    } else if ('spill' in p) throw Error('Unexpected soft budget measurement');
    const counter = v => Number.isInteger(v) && v >= 0;
    if (name === 'slots') {
        // The first block has no predecessor and starts with unused budget.
        // Each wait needs a distinct outstanding block before the last send.
        if (![p.paired, p.single, p.delayed].every(counter) || p.delayed >= p.blocks ||
            p.single > p.blocks - p.active || p.single + p.paired >= p.blocks || 'yields' in p) {
            throw Error('Invalid slot measurement');
        }
    } else if ('single' in p || 'paired' in p || 'delayed' in p) {
        throw Error('Unexpected slot measurement');
    } else if (!share) {
        if ('active' in p || 'limit' in p) throw Error('Unexpected frame measurement');
        return;
    } else if (!counter(p.yields) || p.yields > p.active) throw Error('Invalid frame measurement');
    if (p.limit !== frameLimit(hz, share ?? 0.25) || ![p.active, p.over].every(counter) ||
        p.active < 1 || p.active > p.blocks || p.active > frames || p.over > p.active ||
        !Number.isFinite(p.peak) || p.peak < 0 || p.peak > p.native + 1e-6 ||
        p.peak * p.active < p.native - 1e-6 || (p.peak > p.limit) !== (p.over > 0)) throw Error('Invalid frame measurement');
}
