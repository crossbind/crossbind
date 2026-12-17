// Bound the page/native clock offset with
// calls whose native timestamp must fall between request and response.
const count = 40;

// Default tolerance is in ms for the Android input WebView.
export function clockRange(readings, tolerance = 0.1) {
    if (!Number.isFinite(tolerance) || tolerance < 0) throw Error('Invalid clock tolerance');
    let min = -Infinity;
    let max = Infinity;
    for (const [start, native, end] of readings) {
        if (![start, native, end].every(Number.isFinite) || end < start) throw Error('Invalid clock reading');
        min = Math.max(min, native - end - tolerance);
        max = Math.min(max, native - start + tolerance);
    }
    if (!readings.length || min > max) throw Error('No common clock offset');
    return { offset: (min + max) / 2, uncertainty: (max - min) / 2 + tolerance };
}

export function inputStages(sample, range) {
    const { origin, edit, answer, normal, asynchronous, page } = sample;
    if (![origin, edit, answer, sample.draw, page?.arrival, page?.dispatch, page?.post].every(Number.isFinite)
        || origin <= 0 || edit < 0 || answer < edit || answer > sample.draw ||
        page.arrival > page.dispatch || page.dispatch > page.post ||
        (!sample.queue && [normal, asynchronous].some(t => !Number.isFinite(t) || (t !== -1 && (t < edit || t > sample.draw))))) {
        throw Error('Invalid input stage');
    }
    const outbound = page.arrival + range.offset - origin - edit;
    const inbound = origin + answer - page.post - range.offset;
    // Keep signed estimates near the clock resolution instead of clamping.
    if (Math.min(outbound, inbound) < -range.uncertainty) throw Error('Input outside calibrated clocks');
    const common = { outbound, dispatch: page.dispatch - page.arrival, submit: page.post - page.dispatch, inbound,
        total: answer - edit };
    if (sample.queue) {
        const { cancel, mark } = page;
        const { cancelled, marked } = sample.queue;
        if (![cancel, mark, cancelled, marked].every(Number.isFinite) || cancel < page.dispatch ||
            mark < cancel || mark > page.post || cancelled < edit || marked < cancelled || marked > answer) {
            throw Error('Invalid queue stage');
        }
        const cancelInbound = origin + cancelled - cancel - range.offset;
        const markInbound = origin + marked - mark - range.offset;
        if (Math.min(cancelInbound, markInbound) < -range.uncertainty) throw Error('Queue outside calibrated clocks');
        return { ...common, dispatchToCancel: cancel - page.dispatch, cancelToMark: mark - cancel,
            markToAck: page.post - mark, cancelInbound, markInbound };
    }
    return {
        ...common,
        normal: normal < 0 ? null : normal - edit,
        asynchronous: asynchronous < 0 ? null : asynchronous - edit,
    };
}

export function checkStages(input) {
    const { before, after } = input.clocks;
    if (!Array.isArray(before) || !Array.isArray(after) || before.length !== count || after.length !== count) {
        throw Error('Missing clock readings');
    }
    const range = clockRange([...before, ...after]);
    for (const row of input.rows) {
        for (const sample of row.samples) inputStages(sample, range);
    }
    return range;
}

// The queue fixture has a watch and a start call in flight. Match their
// numeric call ids, not the transport ids of the individual port messages.
function queuePost(state, data, now) {
    if (state.watch && data.includes('["cancel",' + state.watch + ',')) {
        state.page.cancel = now();
        return;
    }
    const match = /\["app",(\d+),\["benchprobe\.queue"\],\[({[^}]*})/.exec(data);
    if (!match) return;
    const [, id, options] = match;
    if (options.includes('"action":"watch"')) state.watch = id;
    if (options.includes('"action":"start"')) state.start = id;
    if (!state.edit || !options.includes('"id":' + state.edit + '}') &&
        !options.includes('"id":' + state.edit + ',')) return;
    if (options.includes('"action":"mark"')) state.page.mark = now();
    if (options.includes('"action":"ack"')) state.page.post = now();
}

// One editor, one outstanding edit. Never retain the envelope or the port token.
export async function traceInput(invoke, port, run, now = () => performance.now()) {
    const readClock = async () => {
        const readings = [];
        for (let i = 0; i < count; ++i) {
            const start = now();
            const native = await invoke('benchprobe.input', { action: 'clock' });
            readings.push([start, native, now()]);
        }
        return readings;
    };
    const before = await readClock();
    const receive = port.onmessage;
    const post = port.postMessage;
    const own = Object.hasOwn(port, 'postMessage');
    let page;
    let queue;
    const traced = async (name, options, callbacks) => {
        if (name === 'benchprobe.queue' && options.action === 'watch') queue = { page: {} };
        if (options.action !== 'start') return invoke(name, options, callbacks);
        page = queue?.page ?? {};
        const trace = queue ? { queueClock: true } : { trace: true };
        const draw = await invoke(name, { ...options, ...trace }, {
            onMessage(id) {
                page.dispatch = now();
                if (queue) queue.edit = id;
                callbacks.onMessage(id);
            },
        });
        const sample = { ...draw, page };
        if (queue && queue.edit !== draw.id) throw Error('Mismatched queue stage');
        queue = undefined;
        page = undefined;
        return sample;
    };
    try {
        port.onmessage = function (event) {
            const at = now();
            if (page && page.arrival === undefined && typeof event.data === 'string' &&
                event.data.includes(queue ? '["msg",' + queue.start + ',' : '["msg",')) {
                page.arrival = at;
            }
            return receive.call(this, event);
        };
        port.postMessage = function (data, ...args) {
            if (queue && typeof data === 'string') queuePost(queue, data, now);
            else if (page && typeof data === 'string' && data.includes('"benchprobe.input"') && data.includes('"ack"')) {
                page.post = now();
            }
            return post.call(this, data, ...args);
        };
        const input = await run(traced);
        input.clocks = { before, after: await readClock() };
        return input;
    } finally {
        port.onmessage = receive;
        if (own) port.postMessage = post;
        else delete port.postMessage;
    }
}
