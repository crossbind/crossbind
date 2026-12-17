// Rotate the ordinary registered job and both timed paths through every
// position. Each pair of processes runs both limits with the same order.
export function timingCase(index) {
    return { burst: 8, limit: 0, concurrency: [2, 4, 4, 2][index % 4], rotation: Math.floor(index / 2) % 3, timing: true };
}

export function timingMode(trial, index) {
    return ['control', 'copy', 'snapshot'][(trial.rotation + Math.floor(index / trial.burst)) % 3];
}

// Read just the probe name and transport id. Neither the page token nor
// the attachment bytes are kept. Small inputs travel as inline messages.
const decoder = new TextDecoder();
function timedId(data) {
    let header;
    if (data instanceof ArrayBuffer) {
        if (data.byteLength < 4) return;
        const n = new DataView(data).getUint32(0, true);
        if (n > data.byteLength - 4) return;
        header = decoder.decode(new Uint8Array(data, 4, n));
    } else if (typeof data === 'string') header = data;
    else return;
    const bar = header.indexOf('|');
    if (bar < 1) return;
    const id = header.slice(0, bar);
    if (!/^\d+$/.test(id)) return;
    let message;
    if (header.startsWith('m=', bar + 1)) {
        const end = header.indexOf('&', bar + 3);
        if (end < 0) return;
        message = decodeURIComponent(header.slice(bar + 3, end));
    } else if (header.startsWith('m|', bar + 1)) {
        message = header.slice(bar + 3 + globalThis.__crossbind_token.length);
    }
    if (message && /^\["app",\d+,\["jobprobe\.timed\.run"\],/.test(message)) return id;
}

// Only the probe receives an augmented result, via the real channel's
// normal id lookup. Frames can be posted and answered in different orders.
export function traceJobs(host, now, port) {
    const original = host.app;
    if (!port || typeof port.onmessage !== 'function') throw new Error('Job timing requires the Android port');
    const rows = [];
    const outgoing = new Map();
    const post = port.postMessage;
    const receive = port.onmessage;
    const own = Object.hasOwn(port, 'postMessage');
    port.postMessage = function (data, ...args) {
        const id = timedId(data);
        if (id === undefined) return post.call(port, data, ...args);
        outgoing.set(id, now());
        try {
            return post.call(port, data, ...args);
        } catch (error) {
            outgoing.delete(id);
            throw error;
        }
    };
    port.onmessage = event => {
        const { data } = event;
        if (typeof data === 'string') {
            const bar = data.indexOf('|');
            const id = data.slice(0, bar);
            const posted = outgoing.get(id);
            if (outgoing.delete(id) && data.startsWith('[0,', bar + 1)) {
                const reply = JSON.parse(data.slice(bar + 1));
                reply[1] = { result: reply[1], posted };
                return receive.call(port, { data: id + '|' + JSON.stringify(reply) });
            }
        }
        return receive.call(port, event);
    };
    const traced = send => (name, ...args) => {
        if (name !== 'jobprobe.timed.run') return send(name, ...args);
        const sent = now();
        const pending = send(name, ...args);
        return pending?.then(reply => {
            if (reply?.posted === undefined) throw new Error('Missing job frame');
            return { ...reply, sent, received: now() };
        });
    };
    host.app = traced(original);
    if (original.tryInputFrame) host.app.tryInputFrame = traced(original.tryInputFrame);
    return {
        rows,
        restore() {
            host.app = original;
            port.onmessage = receive;
            outgoing.clear();
            if (own) port.postMessage = post;
            else delete port.postMessage;
        },
        async measure(index, mode, submit) {
            const begin = now();
            const pending = submit();
            const returned = now();
            const reply = await pending;
            const end = now();
            if (mode === 'control') {
                rows[index] = [index, mode, end - begin];
                return reply;
            }
            const { sent, posted, received, result } = reply;
            const [sum, entry, queue, work] = result;
            // The channel runs inside submit for an idle queue. Do not count
            // the tail of submit a second time. JS and C++ have separate clocks.
            const ready = Math.min(returned, sent);
            const bridge = received - posted - entry - queue - work;
            const parts = [ready - begin, sent - ready, posted - sent, bridge, entry, queue, work, end - received];
            if (parts.some(value => !Number.isFinite(value) || value < 0)) throw new Error('Invalid job timing');
            rows[index] = [index, mode, end - begin, ...parts];
            return sum;
        },
    };
}
