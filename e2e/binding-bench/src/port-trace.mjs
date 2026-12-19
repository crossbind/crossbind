// Private Android probe. Record transport ids and timings, never the page
// token, arguments, URLs or reply content. Restore before reporting chunks.
export function tracePort(port, tokenLength, clock = () => performance.now()) {
    if (!port || typeof port.onmessage !== 'function' || !Number.isInteger(tokenLength)) throw Error('No page port');
    const original = port.postMessage;
    const receive = port.onmessage;
    const own = Object.hasOwn(port, 'postMessage');
    const rows = [];
    const waiting = new Map();
    const gaps = [];
    const long = [];
    const now = () => Math.round(clock() * 1000);
    let last = now();
    const timer = setInterval(() => {
        const at = now();
        if (at - last >= 50000) gaps.push([last, at]);
        last = at;
    }, 16);
    const record = entries => {
        for (const e of entries) long.push([Math.round(e.startTime * 1000), Math.round(e.duration * 1000)]);
    };
    let observer;
    if (globalThis.PerformanceObserver?.supportedEntryTypes?.includes('longtask')) {
        observer = new PerformanceObserver(list => record(list.getEntries()));
        observer.observe({ type: 'longtask' });
    }
    // Only the benchmark page runs here. Observe the actual parse once,
    // without copying its input or keeping the decoded callback arrays.
    const parse = JSON.parse;
    const decoding = [];
    let previousPoll;
    let envelope;
    function timedParse(text, reviver) {
        const current = envelope;
        if (!current || typeof text !== 'string' || current[1] !== text.length || !text.startsWith('[0,[[')) {
            return parse(text, reviver);
        }
        const before = now();
        const result = parse(text, reviver);
        const after = now();
        const entries = result[1];
        const first = entries[0];
        const kind = first[0] === 'numbers' ? 1 : first[0] === 'cb' ? 2 : 0;
        decoding.push([...current, before, after, entries.length, kind, kind ? first[2].length : 0]);
        envelope = undefined;
        return result;
    }
    JSON.parse = timedParse;
    port.postMessage = function (data, ...args) {
        const bar = typeof data === 'string' ? data.indexOf('|') : -1;
        if (bar < 1 || !data.startsWith('m|', bar + 1)) return original.call(port, data, ...args);
        const id = Number(data.slice(0, bar));
        const offset = bar + 3 + tokenLength;
        const header = data.slice(offset, offset + 65);
        const kind = header.startsWith('["events",') ? 1 : header.includes('"benchTimedEmit') ? 2
            : header.includes('"benchEmit') ? 3 : header.includes('"benchAdd"') ? 4
            : header.includes('"releaseCallback"') ? 5 : 0;
        const row = [id, kind, now(), 0, 0, 0];
        if (kind === 1 && previousPoll) {
            previousPoll[5] = row[2];
            previousPoll = undefined;
            envelope = undefined;
        }
        waiting.set(id, row);
        try {
            const result = original.call(port, data, ...args);
            row[3] = now();
            return result;
        } catch (error) {
            waiting.delete(id);
            throw error;
        }
    };
    port.onmessage = function (event) {
        const at = now();
        const data = event.data;
        if (typeof data === 'string') {
            const id = Number(data.slice(0, data.indexOf('|')));
            const row = waiting.get(id);
            if (row) {
                row[4] = at;
                rows.push(row);
                waiting.delete(id);
                if (row[1] === 1) {
                    previousPoll = row;
                    const result = receive.call(port, event);
                    envelope = [id, data.length - data.indexOf('|') - 1, now()];
                    return result;
                }
            }
        }
        return receive.call(port, event);
    };
    return () => {
        if (JSON.parse === timedParse) JSON.parse = parse;
        clearInterval(timer);
        if (observer) {
            record(observer.takeRecords());
            observer.disconnect();
        }
        if (own) port.postMessage = original;
        else delete port.postMessage;
        port.onmessage = receive;
        waiting.clear();
        return { rows, decoding, gaps, long: observer ? long : null };
    };
}
