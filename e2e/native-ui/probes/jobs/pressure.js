// A trial owns a fresh process. For bursts, balance each limit across
// positions and predecessor limits in four blocks of four launches.
const limits = [0, 2, 4, 3, 2, 3, 0, 4, 3, 4, 2, 0, 4, 0, 3, 2];

// Compare admission before submission with snapshotting the entire burst.
// Keep the external limit off when the queue handles admission itself.
export function queueCase(index) {
    const mode = limits[index % limits.length];
    if (mode === 2 || mode === 4) return { burst: 8, limit: mode };
    return { burst: 8, limit: 0, concurrency: mode === 0 ? 2 : 4 };
}

export function snapshotCase(index) {
    const { limit, concurrency } = queueCase(index);
    return { burst: 8, limit: 0, concurrency: concurrency ?? limit, snapshot: limit !== 0 };
}

export function pressureCase(index, burstsOnly = false) {
    if (burstsOnly) return { burst: 8, limit: limits[index % limits.length] };
    const position = index % 8;
    const mode = position < 4 ? position : 7 - position;
    return { burst: mode < 2 ? 1 : 8, limit: mode % 2 ? 2 : 0 };
}

// Keep the original deadlines even when a slot is unavailable. Depth includes
// this call and measures unsettled JS promises, not native queue occupancy.
export async function pressureWorkload({ burst, limit }, count, rate, submit, expected, now, sleep) {
    const open = new Set();
    const results = new Array(count);
    for (let i = 0; i < count; i++) {
        const due = 150 + (i - i % burst) * 1000 / rate;
        if (i % burst === 0) await sleep(Math.max(0, due - now()));
        if (limit && open.size >= limit) await Promise.race(open);
        const at = now();
        const depth = open.size + 1;
        function finish(status) {
            results[i] = [due, at, now(), depth, status];
            open.delete(pending);
        }
        const pending = submit(i).then(
            value => finish(value === expected ? 'ok' : 'incorrect byte sum'),
            error => {
                const message = String(error?.message ?? error);
                finish(message === 'QUEUE_FULL' || message === 'MEMORY_LIMIT' ? message : 'rejected');
            },
        );
        open.add(pending);
    }
    await Promise.all(open);
    return results;
}

export function checkPressure(trial, results) {
    let completed = 0;
    for (const [i, row] of results.entries()) {
        const [, , , depth, status] = row;
        if (trial.limit && depth > trial.limit) throw new Error('Producer exceeded its limit');
        if (status === 'ok') completed++;
        // The timing experiment observes overload. The bounded conformance
        // trials still require every submission to succeed.
        else if (trial.limit || (trial.concurrency && !trial.timing) || !['QUEUE_FULL', 'MEMORY_LIMIT'].includes(status))
            throw new Error('Invalid pressure job ' + i + ' (' + status + ')');
    }
    if (!completed) throw new Error('No pressure job completed');
    return { ...trial, completed, rejected: results.length - completed };
}
