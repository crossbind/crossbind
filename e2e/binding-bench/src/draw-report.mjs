import { checkDrawInput } from './input.mjs';
import { checkStages, inputStages } from './input-stages.mjs';
import { checkQueueInput } from './queue-input.mjs';
import { drawCheckpoints } from './interleave.mjs';

function distribution(rows, read) {
    if (!rows.length) return null;
    const values = rows.map(read).sort((a, b) => a - b);
    const mid = values.length / 2;
    return {
        median: (values[Math.ceil(mid) - 1] + values[Math.floor(mid)]) / 2,
        p95: values[Math.ceil(values.length * 0.95) - 1],
    };
}

// Compare within an edit only. An adaptive link can deliver a different
// interval from the one requested. Neither value proves panel presentation.
function linkTiming(samples, requestedHz) {
    const gaps = [];
    let late = 0, overBudget = 0;
    for (const { cadence, signals } of samples) {
        if (!Array.isArray(cadence) || cadence.length < signals.length) throw Error('Missing link samples');
        for (const [i, pair] of cadence.entries()) {
            if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(Number.isFinite) ||
                pair[1] <= 0 || (i ? pair[0] <= 0 : pair[0] !== 0)) throw Error('Invalid link sample');
            if (!i) continue;
            const target = cadence[i - 1][1];
            const gap = pair[0];
            gaps.push({ gap, target });
            if (gap > 1.5 * target) ++late;
            if (gap > 1500 / requestedHz) ++overBudget;
        }
    }
    return {
        intervals: gaps.length, late, overBudget,
        gapMs: distribution(gaps, x => x.gap),
        targetMs: distribution(gaps, x => x.target),
        pageMs: distribution(samples.flatMap(s => s.frames), x => x),
    };
}

// Only the paint sequence proves whether the acknowledgement missed the
// first draw. Equal timestamps cannot order that draw against cancel or mark.
function missedFirstDraw(late) {
    const counts = { beforeCancel: 0, cancelToMark: 0, markToAck: 0, tied: 0 };
    for (const { first, queue: { cancelled, marked } } of late) {
        if (first === cancelled || first === marked) ++counts.tied;
        else if (first < cancelled) ++counts.beforeCancel;
        else if (first < marked) ++counts.cancelToMark;
        else ++counts.markToAck;
    }
    return counts;
}

// Use each run's clock readings. A page timestamp inside the uncertainty
// interval cannot tell us which side of the first draw the message was on.
function queueTiming(reports, ranges, index) {
    const samples = reports.flatMap((run, i) =>
        run.input.rows[index].samples.map(sample => ({ sample, range: ranges[i] })));
    const stages = samples.map(({ sample, range }) => inputStages(sample, range));
    const ms = Object.fromEntries(Object.keys(stages[0]).map(key => [key, distribution(stages, s => s[key])]));
    const missed = {};
    for (const event of ['arrival', 'dispatch', 'cancel', 'mark', 'post']) {
        const counts = { beforeDraw: 0, uncertain: 0, afterDraw: 0 };
        for (const { sample, range } of samples) {
            if (sample.paints.length === 1) continue;
            const { offset, uncertainty } = range;
            const gap = sample.page[event] + offset - sample.origin - sample.first;
            if (gap < -uncertainty) ++counts.beforeDraw;
            else if (gap > uncertainty) ++counts.afterDraw;
            else ++counts.uncertain;
        }
        missed[event] = counts;
    }
    return { ms, missed };
}

// Run outside the measured page. A display link can change when an editor
// draws, so never pool runs with and without the native frame observer.
export function drawReport(reports, signals, queue = false) {
    if (!reports.length || typeof signals !== 'boolean') throw Error('Missing draw runs or observer mode');
    const { platform, input } = reports[0];
    if (queue && (signals || platform !== 'android')) throw Error('Invalid queue input mode');
    const { hz, editMode, requestedHz = 0 } = input.state;
    if (requestedHz !== 0 && (platform !== 'ios' || !signals || ![60, 120].includes(requestedHz) ||
        !Number.isFinite(hz) || hz < requestedHz)) throw Error('Invalid link rate');
    let hasProbes;
    const ranges = [];
    for (const run of reports) {
        if (run.target !== 'app' || !['macos', 'ios', 'android'].includes(platform) || run.platform !== platform ||
            (run.input.state.requestedHz ?? 0) !== requestedHz || run.input.state.hz !== hz || run.input.state.editMode !== editMode ||
            run.visibility?.length !== 1 || run.visibility[0] !== 'visible') throw Error('Incompatible draw runs');
        if (queue) {
            if (Boolean(run.input.clocks) !== Boolean(input.clocks)) throw Error('Incompatible queue tracing');
            const recorded = checkQueueInput(run.input);
            if (hasProbes !== undefined && hasProbes !== recorded) throw Error('Incompatible queue probes');
            hasProbes = recorded;
            if (input.clocks) {
                ranges.push(checkStages(run.input));
            } else if (run.input.rows.some(row => row.samples.some(s => s.page || s.stagesMs || s.origin !== undefined))) {
                throw Error('Missing queue clock readings');
            }
        } else checkDrawInput(run.input, signals);
    }
    const rows = input.rows.map(({ name, width }, index) => {
        const samples = reports.flatMap(run => run.input.rows[index].samples);
        const late = samples.filter(s => s.paints.length > 1);
        const result = {
            name, width, count: samples.length,
            firstDraw: samples.length - late.length,
            ackMs: distribution(samples, s => s.answer - s.edit),
            untilFirstDrawMs: distribution(samples, s => s.first - s.edit),
            confirmedDrawMs: distribution(samples, s => s.draw),
            lateAckMs: distribution(late, s => s.answer - s.first),
            redrawMs: distribution(late, s => s.draw - s.first),
        };
        if (requestedHz) result.link = linkTiming(samples, requestedHz);
        else if (samples.some(s => 'cadence' in s)) throw Error('Unexpected link samples');
        if (width) {
            result.transferMs = distribution(samples, s => s.transfer);
            result.beforeNextRAF = samples.filter(s => s.transferFrame.ticks === 0).length;
            result.rafCount = distribution(samples, s => s.transferFrame.ticks);
            if (hasProbes) {
                // Keep the four positions separate. Waiting counts values
                // submitted but not yet delivered when the probe was sent.
                result.probes = drawCheckpoints.map((submittedValues, i) => ({
                    submittedValues,
                    elapsedMs: distribution(samples, s => s.producer.probes[i].elapsed),
                    waitingValues: distribution(samples, s => s.producer.probes[i].waiting),
                }));
            }
        }
        if (queue) {
            result.missedFirstDraw = missedFirstDraw(late);
            if (input.clocks) result.timing = queueTiming(reports, ranges, index);
            result.cancelMs = distribution(samples, s => s.queue.cancelled - s.edit);
            result.cancelToMarkMs = distribution(samples, s => s.queue.marked - s.queue.cancelled);
            result.markToAckMs = distribution(samples, s => s.answer - s.queue.marked);
            result.followUpMs = distribution(samples, s => s.queue.followed - s.edit);
            result.ackToFollowUpMs = distribution(samples, s => s.queue.followed - s.answer);
        }
        if (signals) {
            result.signalsBeforeAck = distribution(samples, s => s.signals.filter(t => t < s.answer).length);
            result.signalsBeforeDraw = distribution(samples, s => s.signals.length);
        }
        return result;
    });
    const timing = ranges.length ? { traced: true, maxUncertaintyMs: Math.max(...ranges.map(r => r.uncertainty)) } : {};
    return { platform, hz, ...(requestedHz && { requestedHz }), editMode, signals, ...(queue && { queue }), ...timing, runs: reports.length, rows };
}
