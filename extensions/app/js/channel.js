// The page's channel to the app's host, which the app's crossbind.js (page.js) and the page API of a served origin's page
// (served-page.js) share: the token and the base of the calls the host gives the top frame, WebKit's handler or
// Android's port, and over them the app's functions and events.
import {
    concatenate, toBase64, unpack, CODEC_TAG as TAG,
} from './codec.js';

// The app's host gives this to the top frame of its page alone, and to a page of an origin an extension serves the base
// of its calls, its own origin's.
export const token = globalThis.__crossbind_token;
const callBase = globalThis.__crossbind_calls ?? 'crossbind://app/b';

// A request the host refuses fails its call with what the host answered.
async function checked(response) {
    if (!response.ok) throw new Error((await response.text()) || `crossbind: the app's host answered ${response.status}`);
    return response;
}

// macOS, iOS and Linux: WebKit's message handler, and crossbind:// requests for the bytes.
const WEBKIT = {
    send: (text) => window.webkit.messageHandlers.crossbind.postMessage(text),
    frame: (query, body) => fetch(`${callBase}/frame?${query}`, { method: 'POST', body }).then(checked)
        .then(response => response.headers.get('Content-Type')?.split(';')[0] === 'application/octet-stream'
            ? response.arrayBuffer() : response.text()),
    result: (query) => fetch(`${callBase}/result?${query}`).then(checked).then((response) => response.arrayBuffer()),
    snapshotsFrame: true,
    attachBytes: 16384,
    token,
};

// Android: the port the app hands the top frame as the page starts. A message goes as "<id>|m|<text>", a large result's
// request as "<id>|r|<query>", and a frame as one ArrayBuffer, "<header length><id>|<query>" and the bytes; an answer
// is "<id>|<text>", "<id>|!<what the host refused>", or an ArrayBuffer whose first four bytes hold the id.
function androidTransport(port) {
    const pending = new Map();
    let nextId = 1;
    port.onmessage = ({ data }) => {
        const isBytes = data instanceof ArrayBuffer;
        if (isBytes ? data.byteLength < 4 : typeof data !== 'string') return;
        const bar = isBytes ? 0 : data.indexOf('|');
        const key = isBytes ? '' : data.slice(0, bar);
        // Only the decimal id we sent may consume a pending request. Ignore
        // truncated frames, late replies and duplicates on the same port.
        if (!isBytes && (bar < 1 || !/^[1-9]\d*$/.test(key))) return;
        const id = isBytes ? new DataView(data).getUint32(0, true) : Number(key);
        const request = pending.get(id);
        if (!request) return;
        const { resolve, reject } = request;
        pending.delete(id);
        if (isBytes) resolve(data.slice(4));
        else if (data[bar + 1] === '!') reject(new Error(data.slice(bar + 2)));
        else resolve(data.slice(bar + 1));
    };
    const call = (post) => new Promise((resolve, reject) => {
        const id = nextId;
        nextId += 1;
        pending.set(id, { resolve, reject });
        const fail = error => {
            pending.delete(id);
            reject(error);
        };
        try {
            post(id, fail);
        } catch (error) {
            fail(error);
        }
    });
    const encoder = new TextEncoder();
    const frame = (query, body, defer = false) => call((id, fail) => {
        const header = encoder.encode(`${id}|${query}`);
        const bytes = new Uint8Array(4 + header.length + body.length);
        new DataView(bytes.buffer).setUint32(0, header.length, true);
        bytes.set(header, 4);
        bytes.set(body, 4 + header.length);
        const send = () => port.postMessage(bytes.buffer, [bytes.buffer]);
        // Keep the same microtask order as calls that await the ready port.
        if (defer) Promise.resolve().then(send).catch(fail);
        else send();
    });
    const channel = {
        send: (text) => call((id) => port.postMessage(`${id}|m|${text}`)),
        frame,
        result: (query) => call((id) => port.postMessage(`${id}|r|${query}`)),
        snapshotsFrame: true,
        attachBytes: 16384,
        token,
    };
    // Only install this after the port arrives. Snapshot a mutable range into
    // its final frame now. Already-owned inputs can wait for normal dispatch.
    // Packing smaller attachments synchronously can increase tail latency.
    const immediate = { ...channel, attachBytes: 1024 * 1024, frame: (query, body) => frame(query, body, true) };
    callApp.tryInputFrame = (name, view, owned) => owned ? undefined : inputFrame(immediate, name, view);
    awaitingPort = false;
    return channel;
}

let awaitingPort = Boolean(globalThis.__crossbind_port);
export const transport = globalThis.__crossbind_port ? globalThis.__crossbind_port.then(androidTransport) : WEBKIT;

// What the host pushes, a batch for each request the page leaves waiting for them: the events crossbind/app's
// listeners wait for, and what concerns the functions the page passed to the module, which the protocol's client takes.
// A request the channel failed is made again a moment later; one the host answers null, as when another took its place,
// is the last.
const RETRY_MS = 1000;
const listeners = new Map();
let pushedToClient = null;
let isListening = false;

// The calls of the app's functions that take messages, by the id each went with: what takes them, how many came, and
// what waits for the rest once the answer has told how many there were. Each page counts from a number of its own, so a
// cancel of the page before that comes late cancels none of its calls.
const calls = new Map();
let nextCall = 1 + crypto.getRandomValues(new Uint32Array(1))[0];

// Nothing waits for a listener, so the page hears of its failure as of any uncaught one.
function deliver(listener, value) {
    try {
        listener(value);
    } catch (error) {
        queueMicrotask(() => {
            throw error;
        });
    }
}

function received(id, value) {
    const call = calls.get(id);
    if (!call) return;
    call.received += 1;
    deliver(call.onMessage, unpack(value));
    if (call.received >= call.expected) call.done();
}

async function askForPushes(chosen) {
    try {
        // Each capability is independent. Older hosts read only the
        // single-number flag or ignore the poll's arguments altogether.
        return JSON.parse(await chosen.send(token + JSON.stringify(['events', 0, [], ['numbers', 'tuples']])));
    } catch {
        await new Promise((resolve) => {
            setTimeout(resolve, RETRY_MS);
        });
        return [0, []];
    }
}

function listen() {
    if (isListening) return;
    isListening = true;
    (async () => {
        const chosen = await transport;
        for (;;) {
            const [failed, entries] = await askForPushes(chosen);
            if (failed) throw new Error(entries.message);
            if (entries === null) return;
            for (const entry of entries) {
                // A listener added as the event arrives waits for the next.
                if (entry[0] === 'event') [...(listeners.get(entry[1]) ?? [])].forEach(({ listener }) => deliver(listener, entry[2]));
                else if (entry[0] === 'msg') received(entry[1], entry[2]);
                else pushedToClient?.(entry);
            }
        }
    })().catch((error) => {
        console.error(`crossbind: the page stopped hearing from the app's host: ${error.message}`);
    }).finally(() => {
        // The next call or listener asks again; a call that waits for its messages hears no more of them.
        isListening = false;
        for (const call of calls.values()) call.fail?.(new Error("crossbind: the page stopped hearing from the app's host before the call's messages came"));
    });
}

// The protocol's client, which initNative() connects, takes the pushes of the module's own from here on.
export function listenForClient(handler) {
    pushedToClient = handler;
    listen();
}

// Tells the host that the page listens to the events of this name from now on, or no more: the host sends a page those
// of the names it listens to alone.
function tell(name, isListening) {
    Promise.resolve(transport).then((chosen) => chosen.send(token + JSON.stringify(['listen', 0, [name], [isListening ? 1 : 0]]))).catch(() => {});
}

// Calls listener with each event of this name the app's native code emits from now on, until the function it returns
// is called. Each call listens anew, as a listener passed twice runs twice.
export function on(name, listener) {
    if (!token) throw new Error("crossbind: only the top frame of an app's own page reaches the app's events");
    if (!listeners.has(name)) {
        listeners.set(name, new Set());
        tell(name, true);
    }
    const subscription = { listener };
    listeners.get(name).add(subscription);
    listen();
    return () => {
        const named = listeners.get(name);
        if (!named?.delete(subscription) || named.size > 0) return;
        listeners.delete(name);
        tell(name, false);
    };
}

const isBuffer = (value) => value instanceof ArrayBuffer || (typeof SharedArrayBuffer === 'function' && value instanceof SharedArrayBuffer);

// The JSON of a call's message, each typed array, DataView and ArrayBuffer in it as its bytes: in the text, or from
// transport.attachBytes up as an attachment of its frame. A view's own toJSON, as a Buffer's, gives way to its bytes.
function bytesReplacer(attachments, attachBytes) {
    return function replace(key, value) {
        const raw = this[key];
        const view = isBuffer(raw) ? new Uint8Array(raw) : raw;
        if (!ArrayBuffer.isView(view)) return value;
        const bytes = new Uint8Array(view.buffer, view.byteOffset, view.byteLength);
        if (bytes.byteLength < attachBytes) return { [TAG]: 'view', k: 'Uint8Array', v: toBase64(bytes) };
        attachments.push(bytes);
        return { [TAG]: 'att', i: attachments.length - 1 };
    };
}

function sendCall(chosen, text, attachments, direct) {
    if (attachments.length === 0) return chosen.send(token + text);
    // A frame's message names the kind and the length of each attachment after its own four parts.
    const framed = `${text.slice(0, -1)},${JSON.stringify(attachments.map((bytes) => ['Uint8Array', bytes.byteLength]))}]`;
    // fetch consumes the view's exact range. Android copies it into its port frame synchronously.
    // Shared buffers still need a private copy for fetch.
    const body = attachments.length === 1 && attachments[0].buffer instanceof ArrayBuffer
        ? attachments[0] : concatenate(attachments);
    const reply = direct ? '&reply=bytes' : '';
    return chosen.frame(`m=${encodeURIComponent(framed)}${reply}&t=${token}`, body);
}

const isBig = (value) => value !== null && typeof value === 'object' && value[TAG] === 'big';

function splitBytes(bytes, lengths) {
    let remaining = bytes.length;
    if (!Array.isArray(lengths) || !lengths.length) throw new Error('crossbind: invalid batch lengths');
    for (const n of lengths) {
        if (!Number.isSafeInteger(n) || n < 0 || n > remaining) throw new Error('crossbind: invalid batch length');
        remaining -= n;
    }
    if (remaining) throw new Error('crossbind: incomplete batch lengths');
    // Preserve independent, transferable backing stores, including empty results.
    let offset = 0;
    return lengths.map(n => {
        const start = offset;
        offset += n;
        return bytes.slice(start, offset);
    });
}

function frameParts(buffer) {
    const view = new DataView(buffer);
    if (view.byteLength < 4) throw new Error('crossbind: missing batch header');
    const count = view.getUint32(0, true);
    if (!count || count > (view.byteLength - 4) / 4) throw new Error('crossbind: invalid batch header');
    const lengths = Array.from({ length: count }, (_, i) => view.getUint32(4 + 4 * i, true));
    return splitBytes(new Uint8Array(buffer, 4 + count * 4), lengths);
}

// A result whose bytes the host keeps for a request of their own, or what the reply carried.
async function resultOf(chosen, value) {
    if (!isBig(value)) return unpack(value);
    const bytes = new Uint8Array(await chosen.result(`id=${value.v}&t=${token}`));
    return value.lengths === undefined ? bytes : splitBytes(bytes, value.lengths);
}

// The host lets go of a large result once it is asked for, so one the page no longer waits for is asked for still.
function releaseResult(chosen, reply) {
    if (reply instanceof ArrayBuffer) return;
    const [failed, value] = JSON.parse(reply);
    if (!failed && isBig(value)) chosen.result(`id=${value.v}&t=${token}`).catch(() => {});
}

// As fetch() rejects for an aborted signal, where an engine gives the signal no reason of its own.
const reasonOf = (signal) => signal.reason ?? new DOMException('crossbind: the call was cancelled', 'AbortError');

// One of the app's own functions, which crossbind/app calls: its answer, or the error the host gave, once the messages
// the function sent before it have reached onMessage. signal cancels it, which the host tells the function, unless it
// has answered.
export function callApp(name, options, callbacks) {
    return dispatchApp(name, options, callbacks);
}

// Only use a stable, private range. A plain view also leaves a Buffer's toJSON behind.
function inputFrame(channel, name, view) {
    if (view.byteLength < channel.attachBytes || !(view.buffer instanceof ArrayBuffer) || view.buffer.resizable) return undefined;
    const input = new Uint8Array(view.buffer, view.byteOffset, view.byteLength);
    return dispatchApp(name, { input }, {}, channel);
}

if (transport === WEBKIT) {
    callApp.tryInputFrame = (name, view) => inputFrame(WEBKIT, name, view);
}

async function dispatchApp(name, options, { onMessage, signal } = {}, ready) {
    if (!token) throw new Error("crossbind: only the top frame of an app's own page reaches the app's functions");
    if (signal?.aborted) throw reasonOf(signal);
    // Each wait of the call ends as the signal aborts, which then tells the host what it has to know.
    let onAbort = null;
    let cancel = () => {};
    const aborted = signal && new Promise((resolve, reject) => {
        onAbort = () => {
            reject(reasonOf(signal));
            cancel();
        };
        signal.addEventListener('abort', onAbort, { once: true });
    });
    aborted?.catch(() => {});
    const unlessAborted = (promise) => (aborted ? Promise.race([promise, aborted]) : promise);
    let id = 0;
    try {
        // Racing only signalled calls against the transport adds a microtask
        // before send, letting the next ordinary call overtake them. While
        // Android is connecting, race cancellation against the whole call
        // and submit from the same transport reaction as any other caller.
        if (aborted && awaitingPort && !ready) {
            return await unlessAborted(transport.then(channel => {
                signal.removeEventListener('abort', onAbort);
                return dispatchApp(name, options, { onMessage, signal }, channel);
            }));
        }
        const chosen = ready ?? await transport;
        // The signal may have been aborted before this turn could send anything.
        if (signal?.aborted) throw reasonOf(signal);
        id = nextCall;
        nextCall += 1;
        const attachments = [];
        // Older hosts consume only the first two fields. Only a page advertising
        // support for grouped byte replies can receive one.
        const args = [options, onMessage ? 1 : 0];
        const batch = name.endsWith('.batch');
        if (batch) args.push('bytes');
        const text = JSON.stringify(['app', id, [name], args], bytesReplacer(attachments, chosen.attachBytes));
        const call = {
            onMessage, received: 0, expected: Infinity, done: null, fail: null,
        };
        if (onMessage) {
            calls.set(id, call);
            listen();
        }
        // Progress messages require the ordinary reply's message count. Old
        // hosts ignore the query option and still send a JSON reply.
        const direct = !onMessage && (batch || name.endsWith('.run'));
        const sending = sendCall(chosen, text, attachments, direct);
        let isAnswered = false;
        let isRead = false;
        sending.then(() => { isAnswered = true; }, () => { isAnswered = true; });
        cancel = () => {
            calls.delete(id);
            sending.then((reply) => (isRead ? undefined : releaseResult(chosen, reply)), () => {});
            if (isAnswered) return;
            try {
                // A call in a frame may come after its cancel, which the host keeps for it.
                chosen.send(token + JSON.stringify(['cancel', id, [], [attachments.length > 0 ? 1 : 0]])).catch(() => {});
            } catch {
                // The channel went with the page.
            }
        };
        const reply = await unlessAborted(sending);
        isRead = true;
        if (reply instanceof ArrayBuffer) {
            if (!direct || !attachments.length) throw new Error('crossbind: unexpected binary reply');
            return batch ? frameParts(reply) : new Uint8Array(reply);
        }
        const [failed, value, sent = 0] = JSON.parse(reply);
        const result = failed ? null : resultOf(chosen, value);
        result?.catch(() => {});
        if (onMessage && call.received < sent) {
            listen();
            await unlessAborted(new Promise((resolve, reject) => {
                call.expected = sent;
                call.done = resolve;
                call.fail = reject;
            }));
        }
        if (failed) throw Object.assign(new Error(value.message), { name: value.name });
        return await unlessAborted(result);
    } finally {
        calls.delete(id);
        if (onAbort) signal.removeEventListener('abort', onAbort);
    }
}
