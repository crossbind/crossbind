import { readFileSync } from 'node:fs';

// Export one run and one clock at a time. A lane represents an outstanding
// request, not a CPU thread. An unresolved transport delay must never move
// a native event to a made-up position on the caller's clock.
export function timeline({ unit, rows }, native = false) {
    if (unit !== 'ms' || !rows.length) throw Error('Expected spans in milliseconds');
    const traceEvents = [];
    const available = [];
    const ids = new Set();
    const requests = [];
    for (const row of rows) {
        if (ids.has(row.id) || !Number.isSafeInteger(row.id) || (row.parent !== null && !ids.has(row.parent)))
            throw Error('Invalid request or parent');
        ids.add(row.id);
        const { entry, dispatch, body, startMs } = row.native ?? {};
        if (native && !row.native) continue;
        const start = native ? startMs : row.start;
        const stages = native ? [['entry', entry], ['dispatch', dispatch], ['body', body]]
            : [['submit', row.returned - start], ['settle', row.end - row.returned]];
        if (!Number.isFinite(start) || stages.some(([, dt]) => !Number.isFinite(dt) || dt < 0))
            throw Error('Invalid span time');
        requests.push({ row, start, stages });
    }
    if (!requests.length) throw Error('No requests for selected clock');
    requests.sort((a, b) => a.start - b.start);
    const origin = requests[0].start;
    for (const { row, start, stages } of requests) {
        let lane = available.findIndex(end => end <= start);
        if (lane < 0) {
            lane = available.length;
            traceEvents.push({ ph: 'M', name: 'thread_name', pid: 1, tid: lane + 1,
                args: { name: (native ? 'Native' : 'JS') + ' request lane ' + (lane + 1) } });
        }
        const args = { id: row.id, parent: row.parent, outcome: row.outcome,
            pending: row.pending, logicalBytes: row.bytes };
        if (row.native) Object.assign(args, { entryThread: row.entryThread, bodyThread: row.thread,
            waiting: row.nativeWaiting, uncertaintyMs: row.native.uncertainty, resolved: row.native.resolved });
        let elapsed = 0;
        for (const [stage, duration] of stages) {
            // A zero reading is below resolution. Preserve it as an instant
            // rather than extending it to a positive duration.
            traceEvents.push({ name: row.kind + '.' + stage, cat: native ? 'native' : 'caller',
                pid: 1, tid: lane + 1, ts: (start - origin + elapsed) * 1000, args,
                ...(duration === 0 ? { ph: 'i', s: 't' } : { ph: 'X', dur: duration * 1000 }) });
            elapsed += duration;
        }
        available[lane] = native ? start + elapsed : row.end;
    }
    return { traceEvents };
}

if (import.meta.main) {
    const report = JSON.parse(readFileSync(0, 'utf8'));
    console.log(JSON.stringify(timeline(report.spans, process.argv.includes('--native'))));
}
