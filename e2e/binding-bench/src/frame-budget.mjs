export function frameLimit(hz, share) {
    if (!Number.isFinite(hz) || hz <= 0 || ![0.25, 0.5].includes(share)) throw Error('Invalid frame budget');
    return Math.min(1000 / hz, 1000 / 60) * share;
}

function waiter() {
    let pending;
    let resolve;
    return {
        wait() {
            pending ??= new Promise(done => { resolve = done; });
            return pending;
        },
        wake() {
            if (!pending) return;
            pending = undefined;
            resolve();
        },
    };
}

function charge(stats, frame, ms) {
    if (frame.measured <= stats.limit && frame.measured + ms > stats.limit) ++stats.over;
    frame.measured += ms;
    stats.peak = Math.max(stats.peak, frame.measured);
}

// Charge both producers against the same WebView frame. The native timer
// covers production only. Record overshoots instead of pretending that an
// estimate limits elapsed time or can interrupt a call already in Hermes.
export function frameBudget(hz, share, keepSending = false) {
    const limit = frameLimit(hz, share);
    let cost = 1 / 2048;
    let current;
    const gate = waiter();
    let waiting = false;
    let stopped = false;
    const stats = { limit, active: 0, yields: 0, over: 0, peak: 0 };
    if (keepSending) stats.spill = 0;
    function advance() {
        current = { remaining: limit, measured: 0 };
        waiting = false;
        gate.wake();
    }
    advance();
    return {
        stats, advance,
        reserve() {
            if (stopped) throw Error('Frame budget closed');
            let size = 4096;
            // Leave room for a second producer when possible. One minimum
            // block may run on a fresh frame even if its estimate is high.
            while (size > 1024 && size * cost > limit / 2) size /= 2;
            while (size > 1024 && size * cost > current.remaining) size /= 2;
            if (current.remaining === limit) ++stats.active;
            else if (size * cost > current.remaining) {
                // Only the minimum block is left. The soft limit trades
                // more work in this frame for avoiding a whole frame wait.
                if (!keepSending) return null;
                ++stats.spill;
            }
            current.remaining -= size * cost;
            return { size, frame: current };
        },
        observe({ frame }, n, ms) {
            cost = Math.max(1e-9, 0.75 * cost + 0.25 * ms / n);
            charge(stats, frame, ms);
            frame.remaining = Math.min(frame.remaining, limit - frame.measured);
        },
        wait() {
            if (!waiting) ++stats.yields;
            waiting = true;
            return gate.wait();
        },
        close() {
            stopped = true;
            advance();
        },
    };
}

// Keep each submission at 4096 values. Once the shared estimate reaches
// a quarter frame, let the outstanding pair drain and run one at a time.
// A frame tick opens the second slot again. The final reply also wakes
// waiters so progress never depends on another frame arriving.
export function slotBudget(hz) {
    const limit = frameLimit(hz, 0.25);
    const stats = { limit, active: 0, paired: 0, delayed: 0, single: 0, peak: 0, over: 0 };
    const gate = waiter();
    let frame;
    let outstanding = 0;
    let estimate = 2;
    let closed = false;

    function advance() {
        frame = { used: 0, measured: 0 };
        gate.wake();
    }
    advance();
    return {
        stats, advance,
        reserve() {
            if (closed) throw Error('Frame budget closed');
            if (outstanding === 2) throw Error('Both slots occupied');
            const over = frame.used >= limit;
            if (over && outstanding) return null;
            if (!frame.used) ++stats.active;
            if (outstanding) ++stats.paired;
            if (over) ++stats.single;
            ++outstanding;
            frame.used += estimate;
            return { size: 4096, frame, estimate };
        },
        observe(ticket, n, ms) {
            if (n !== ticket.size || !outstanding) throw Error('Invalid slot completion');
            --outstanding;
            ticket.frame.used += Math.max(0, ms - ticket.estimate);
            charge(stats, ticket.frame, ms);
            estimate = Math.max(1e-9, 0.75 * estimate + 0.25 * ms);
            if (!outstanding) gate.wake();
        },
        wait() {
            ++stats.delayed;
            return gate.wait();
        },
        close() {
            closed = true;
            gate.wake();
        },
    };
}
