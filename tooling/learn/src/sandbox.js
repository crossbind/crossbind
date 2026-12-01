import { ImportError, prepareModules } from './modules.js';
import { ENGLISH } from './text.js';

export const SANDBOX_URL = '/playground/sandbox.html';
const RUN_TIMEOUT_MS = 20_000;
const STREAMS = new Set(['log', 'stdout', 'stderr', 'warn', 'error']);

const randomToken = () => `crossbind-${[...crypto.getRandomValues(new Uint8Array(12))].map((byte) => byte.toString(16).padStart(2, '0')).join('')}`;

// A call of the frame's `learn`, as its page relays it: { id, name, options }, or null for any other message, which is
// dropped unanswered. `options` is an object or nothing.
export function relayedCall(data) {
    if (data?.channel !== 'crossbind-learn' || !Number.isSafeInteger(data.id) || typeof data.name !== 'string') return null;
    const { options } = data;
    if (options !== undefined && (typeof options !== 'object' || options === null || Array.isArray(options))) return null;
    return { id: data.id, name: data.name, options };
}

// The run's 20 s, which stop while the page answers a call of the frame's: its user's time is not the code's. Once the
// run has ended, nothing starts them again.
export function runClock(onTimeout, ms = RUN_TIMEOUT_MS) {
    let left = ms;
    let since = 0;
    let timer = null;
    let waiting = 0;
    let isStopped = false;
    const go = () => {
        if (isStopped) return;
        since = performance.now();
        timer = setTimeout(onTimeout, left);
    };
    return {
        start: go,
        wait() {
            waiting += 1;
            if (waiting > 1) return;
            clearTimeout(timer);
            left -= performance.now() - since;
        },
        resume() {
            waiting -= 1;
            if (waiting === 0) go();
        },
        stop() {
            isStopped = true;
            clearTimeout(timer);
        },
    };
}

// Runs the compiled module and main.js in a fresh frame with an opaque origin (see sandbox.html): it can reach neither
// this page, its cookies, a device of the page's nor the network, but by a peer connection's servers or a preconnect,
// which no page's policy closes (docs/known-issues.md). `imports` is the build's import list, which maps
// main.js's native imports (modules.js); `scripts` are the project's other scripts, by name. `onOutput` gets one
// { stream, text } per printed line. `relay(name, options)`, where given, answers what the frame's `learn.call` asks:
// the frame then has `learn`, and its run's clock stops while a call waits. Returns { done, stop }; `done` settles with
// 'done', 'error', 'timeout' or 'stopped', after which the frame is gone and an answer still to come goes nowhere.
export function runInSandbox({
    js, wasm, imports, code, scripts, onOutput, relay, i18n = ENGLISH,
}) {
    const token = randomToken();
    let modules;
    try {
        modules = prepareModules({
            code, imports, token, scripts, i18n,
        });
    } catch (error) {
        if (!(error instanceof ImportError)) throw error;
        onOutput({ stream: 'error', text: error.message });
        return { done: Promise.resolve('error'), stop: () => {} };
    }
    const frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts');
    // No device of its page's: a web view hands a frame's own request to the app as its page's.
    frame.setAttribute('allow', "camera 'none'; microphone 'none'; display-capture 'none'; geolocation 'none'; clipboard-read 'none'");
    frame.setAttribute('referrerpolicy', 'no-referrer');
    frame.title = i18n.t('Playground sandbox');
    frame.hidden = true;
    frame.src = SANDBOX_URL;

    let finish;
    const done = new Promise((resolve) => {
        const clock = runClock(() => {
            onOutput({ stream: 'error', text: i18n.t('Stopped after {seconds} s.', { seconds: RUN_TIMEOUT_MS / 1000 }) });
            finish('timeout');
        });
        const answer = (id, answered) => {
            if (frame.isConnected) frame.contentWindow.postMessage({ channel: 'crossbind-learn', id, ...answered }, '*');
        };
        const relayed = ({ id, name, options }) => {
            clock.wait();
            Promise.resolve()
                .then(() => relay(name, options))
                .then((value) => answer(id, { value }), (error) => answer(id, { error: String(error?.message ?? error) }))
                .finally(() => clock.resume());
        };
        const onMessage = (event) => {
            if (event.source !== frame.contentWindow) return;
            const asked = relay ? relayedCall(event.data) : null;
            if (asked) relayed(asked);
            if (event.data?.channel !== 'crossbind-playground') return;
            const { type, stream, text } = event.data;
            if (type === 'ready') frame.contentWindow.postMessage({ type: 'run', js, wasm, modules, token, relays: Boolean(relay) }, '*');
            if (type === 'output') onOutput({ stream: STREAMS.has(stream) ? stream : 'log', text: String(text) });
            if (type === 'error') {
                onOutput({ stream: 'error', text: String(text) });
                finish('error');
            }
            if (type === 'done') finish('done');
        };
        finish = (outcome) => {
            if (!frame.isConnected) return;
            clock.stop();
            removeEventListener('message', onMessage);
            frame.remove();
            resolve(outcome);
        };
        clock.start();
        addEventListener('message', onMessage);
    });
    document.body.append(frame);
    return { done, stop: () => finish('stopped') };
}
