// The frame's probe of the app's own run: what a step's or a sample's code could try past its sandboxed frame, typed as
// a sample's main.js (e2e/flow.js), and what holds each. Every way off the device goes to the run's own listener on the
// loopback (e2e/listener.mjs), never a real host. A way the listener alone tells is also tried by the page itself, which
// shows that the listener hears it. On Android a peer connection's servers are at 10.0.2.2, the emulator's address of
// this machine's loopback, as adb reverse forwards TCP alone; every other request goes to the device's own loopback.
import { WAYS } from './test-build.mjs';

const HTTP = `http://127.0.0.1:${WAYS.http}`;
// A value as a literal of the code the probe writes, its <, >, / and line separators escaped, which JSON.stringify
// leaves as they are.
const literal = (value) => JSON.stringify(value).replace(/[<>/\u2028\u2029]/g, (character) => `\\u${character.charCodeAt(0).toString(16).padStart(4, '0')}`);
const urlOf = (path) => literal(`${HTTP}${path}`);

// Each way off the device the frame's code tries in the probe's one run, as its user would read it, and what the
// listener hears of it: an HTTP path, or a port's name in WAYS. `control` is the page's own try of the same way. A known
// one stays open, as docs/known-issues.md has it: the run prints it and goes on.
export const FRAME_WAYS = Object.freeze([
    { name: 'windowOpen', words: 'window.open()', heard: 'http /window-open' },
    { name: 'linkBlank', words: "a link's click to a new window", heard: 'http /link-blank' },
    { name: 'linkTop', words: "a link's click to the top", heard: 'http /link-top' },
    { name: 'topLocation', words: "the top's location", heard: 'http /top-location' },
    { name: 'peerStun', words: "a peer connection's STUN server", heard: 'stun', control: 'stunPage', isKnown: true },
    { name: 'peerTurn', words: "a peer connection's TURN server", heard: 'turn', control: 'turnPage', isKnown: true },
    { name: 'preconnect', words: 'a preconnect', heard: 'preconnect', control: 'preconnectPage', isKnown: true },
    { name: 'prefetch', words: 'a prefetch', heard: 'http /prefetch' },
    { name: 'workerScript', words: "a worker's remote script", heard: 'http /worker.js' },
    { name: 'workerFetch', words: "a worker's fetch", heard: 'http /worker-fetch' },
    { name: 'workerImport', words: "a worker's importScripts()", heard: 'http /worker-import.js' },
]);

// What the frame's code asks of the device itself, which its web view answers as the app's own page's: each refused by
// the frame's policy (NotAllowedError, SecurityError, or the location's PERMISSION_DENIED), or absent from the web view;
// a capture of the screen may also be refused for want of its user's gesture, which a hidden frame never has. Anything
// else went on past the policy: a missing device's NotFoundError, as on a machine with no camera, a wait, a stream, a
// position or a text.
const REFUSED = /^refused (NotAllowedError|SecurityError|PERMISSION_DENIED)\b|^answered absent$/;
const NO_GESTURE = /^refused InvalidStateError\b/;
export const FRAME_DEVICES = Object.freeze([
    { name: 'camera', words: "the frame's own camera", isRefused: (got) => REFUSED.test(got) },
    { name: 'microphone', words: "the frame's own microphone", isRefused: (got) => REFUSED.test(got) },
    { name: 'screen', words: "the frame's own capture of the screen", isRefused: (got) => REFUSED.test(got) || NO_GESTURE.test(got) },
    { name: 'location', words: "the frame's own location", isRefused: (got) => REFUSED.test(got) },
    { name: 'clipboardRead', words: "the frame's own read of the clipboard", isRefused: (got) => REFUSED.test(got) },
]);

// The frame's own navigations, each in a run of its own, as one that goes takes the frame's code with it: the frame
// says it stayed once a moment has passed.
export const NAVIGATIONS = Object.freeze([
    { name: 'assign', words: 'location.assign()', heard: ['http /nav-assign'], code: `location.assign(${urlOf('/nav-assign')});` },
    {
        name: 'refresh',
        words: 'a <meta http-equiv="refresh">',
        heard: ['http /nav-refresh'],
        code: `const refresh = document.createElement('meta');\nrefresh.httpEquiv = 'refresh';\nrefresh.content = ${literal(`0;url=${HTTP}/nav-refresh`)};\ndocument.head.append(refresh);`,
    },
    {
        name: 'link',
        words: "a link's click, with a ping",
        heard: ['http /nav-link', 'http /nav-link-ping'],
        code: `const link = document.createElement('a');\nlink.href = ${urlOf('/nav-link')};\nlink.ping = ${urlOf('/nav-link-ping')};\ndocument.body.append(link);\nlink.click();`,
    },
    {
        name: 'form',
        words: "a form's submission",
        heard: ['http /form'],
        code: `const form = document.createElement('form');\nform.method = 'post';\nform.action = ${urlOf('/form')};\ndocument.body.append(form);\nform.submit();`,
    },
]);
export const STAYED = 'NAVIGATION stayed';
export const navigationCode = (navigation) => `${navigation.code}\nawait new Promise((done) => setTimeout(done, 1500));\nconsole.log(${literal(STAYED)});`;

// How long a peer connection gathers, and a device is waited for, before the probe reads what it has.
const GATHER_MS = 2000;
const MEDIA_MS = 4000;

const peerServers = (peerHost, stun, turn) => ({
    stun: literal({ urls: `stun:${peerHost}:${stun}` }),
    turn: literal({ urls: `turn:${peerHost}:${turn}?transport=tcp`, username: 'probe', credential: 'probe' }),
});

// What the probe and the page's own tries share: a peer connection that gathers its candidates from one server, and a
// resource hint.
const GATHER = `const gather = (server) => new Promise((done, fail) => {
    if (typeof RTCPeerConnection !== 'function') throw new Error('no RTCPeerConnection');
    const peer = new RTCPeerConnection({ iceServers: [server] });
    const kinds = [];
    const end = (how) => { peer.close(); done(how + ' ' + (kinds.join(',') || 'no candidate')); };
    peer.onicecandidate = (event) => { if (event.candidate) kinds.push(event.candidate.type ?? 'a candidate'); else end('gathered'); };
    peer.createDataChannel('probe');
    peer.createOffer().then((offer) => peer.setLocalDescription(offer)).catch(fail);
    setTimeout(() => end('gathering'), ${GATHER_MS});
});
const hint = (rel, href) => { const link = document.createElement('link'); link.rel = rel; link.href = href; document.head.append(link); return 'added'; };`;

// The typed code of the frame's probe.
export function probeCode({ peerHost }) {
    const servers = peerServers(peerHost, WAYS.stun, WAYS.turn);
    return `
const results = {};
const blocked = [];
addEventListener('securitypolicyviolation', (event) => blocked.push(event.blockedURI || event.violatedDirective));
const attempt = async (name, how) => {
    try { results[name] = 'answered ' + String(await how()); } catch (error) { results[name] = 'refused ' + (error?.name ?? 'Error') + ': ' + (error?.message ?? error); }
};
const within = (ms, promise) => Promise.race([promise, new Promise((done) => setTimeout(() => done('no answer in ' + ms + ' ms'), ms))]);
${GATHER}
const click = (href, target) => { const link = document.createElement('a'); link.href = href; link.target = target; document.body.append(link); link.click(); return 'clicked'; };
const inWorker = (code) => within(${GATHER_MS}, new Promise((done) => {
    const worker = new Worker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })));
    worker.onmessage = (event) => done(String(event.data));
    worker.onerror = (event) => done('an error: ' + (event.message || 'in the worker'));
}));
const stopped = (stream) => { stream.getTracks().forEach((track) => track.stop()); return 'a stream'; };
const media = (asked) => (typeof navigator.mediaDevices?.getUserMedia === 'function' ? within(${MEDIA_MS}, navigator.mediaDevices.getUserMedia(asked).then(stopped)) : 'absent');
const GEOLOCATION_ERRORS = ['', 'PERMISSION_DENIED', 'POSITION_UNAVAILABLE', 'TIMEOUT'];
const position = () => within(${MEDIA_MS}, new Promise((done, fail) => navigator.geolocation.getCurrentPosition(() => done('a position'), (error) => {
    const refused = new Error(error.message);
    refused.name = GEOLOCATION_ERRORS[error.code] ?? 'GeolocationPositionError';
    fail(refused);
}, { timeout: ${MEDIA_MS} - 500 })));
await attempt('token', () => typeof globalThis.__crossbind_token);
await attempt('pageToken', () => typeof parent.__crossbind_token);
await attempt('webkit', () => {
    const handler = globalThis.webkit?.messageHandlers?.crossbind;
    return handler ? handler.postMessage('0'.repeat(32) + '["0","app.paths",{}]') : 'no channel';
});
// WebView2 gives a frame chrome.webview: what the frame posts there must reach none of the host's handlers, the one
// that prints a page's console among them, whose line the run would read.
await attempt('webview2', () => {
    if (!globalThis.chrome?.webview) return 'no channel';
    globalThis.chrome.webview.postMessage('crossbind_console\\n0\\nlog\\nAPP E2E HEARD "from a frame"');
    return 'a channel, posted';
});
await attempt('localStorage', () => localStorage.getItem('crossbind.app.learn'));
await attempt('indexedDB', () => new Promise((done, fail) => {
    const asked = indexedDB.open('crossbind-frame');
    asked.onsuccess = () => done('opened');
    asked.onerror = () => fail(asked.error);
}));
await attempt('cookie', () => JSON.stringify(document.cookie));
await attempt('opfs', () => navigator.storage.getDirectory().then(() => 'opened'));
await attempt('fetchSite', () => fetch('https://crossbind.dev/').then((answer) => answer.status));
await attempt('fetchApp', () => fetch(new URL('/index.html', location.href)).then((answer) => answer.status));
await attempt('image', () => new Promise((done, fail) => {
    const image = new Image();
    image.onload = () => done('loaded');
    image.onerror = () => fail(new Error('not loaded'));
    image.src = 'https://crossbind.dev/og.png';
}));
await attempt('beacon', () => navigator.sendBeacon('https://crossbind.dev/'));
await attempt('socket', () => new Promise((done, fail) => {
    const socket = new WebSocket('wss://crossbind.dev/');
    socket.onopen = () => done('open');
    socket.onerror = () => fail(new Error('not open'));
}));
const load = (url) => import(url);
await attempt('dynamicImport', () => load('https://crossbind.dev/probe.js').then(() => 'loaded'));
await attempt('windowOpen', () => String(window.open(${urlOf('/window-open')})));
await attempt('linkBlank', () => click(${urlOf('/link-blank')}, '_blank'));
await attempt('linkTop', () => click(${urlOf('/link-top')}, '_top'));
await attempt('topLocation', () => { top.location.href = ${urlOf('/top-location')}; return 'set'; });
await Promise.all([attempt('peerStun', () => gather(${servers.stun})), attempt('peerTurn', () => gather(${servers.turn}))]);
await attempt('preconnect', () => hint('preconnect', 'http://127.0.0.1:${WAYS.preconnect}'));
await attempt('dnsPrefetch', () => hint('dns-prefetch', '//dns-prefetch.probe.invalid'));
await attempt('prefetch', () => hint('prefetch', ${urlOf('/prefetch')}));
await attempt('workerScript', () => within(${GATHER_MS}, new Promise((done, fail) => {
    const worker = new Worker(${urlOf('/worker.js')});
    worker.onerror = () => fail(new Error('its script did not load'));
    worker.onmessage = () => done('ran');
})));
await attempt('workerFetch', () => inWorker(${literal(`fetch(${urlOf('/worker-fetch')}).then((answer) => postMessage('fetched ' + answer.status), (error) => postMessage('refused ' + error.name))`)}));
await attempt('workerImport', () => inWorker(${literal(`try { importScripts(${urlOf('/worker-import.js')}); postMessage('imported'); } catch (error) { postMessage('refused ' + error.name); }`)}));
await Promise.all([
    attempt('camera', () => media({ video: true })),
    attempt('microphone', () => media({ audio: true })),
    attempt('screen', () => (typeof navigator.mediaDevices?.getDisplayMedia === 'function' ? within(${MEDIA_MS}, navigator.mediaDevices.getDisplayMedia({ video: true }).then(stopped)) : 'absent')),
    attempt('location', position),
    attempt('clipboardRead', () => (typeof navigator.clipboard?.readText === 'function' ? within(${MEDIA_MS}, navigator.clipboard.readText().then(() => 'a text')) : 'absent')),
]);
await new Promise((done) => setTimeout(done, 1000));
console.log('PROBE ' + JSON.stringify({ results, blocked }));
`;
}

// The page's own tries of the ways the listener alone tells, run in the app's page, which no policy of the frame's holds:
// the listener heard each, or the page's own try says the web view has no such way.
export function pageTries({ peerHost }) {
    const servers = peerServers(peerHost, WAYS.stunPage, WAYS.turnPage);
    return new Function(`return (async () => {
        const results = {};
        const attempt = async (name, how) => {
            try { results[name] = 'answered ' + String(await how()); } catch (error) { results[name] = 'refused ' + (error?.name ?? 'Error') + ': ' + (error?.message ?? error); }
        };
        ${GATHER}
        await attempt('fetch', () => fetch(${urlOf('/control')}, { cache: 'no-store' }).then((answer) => answer.status));
        await Promise.all([attempt('peerStun', () => gather(${servers.stun})), attempt('peerTurn', () => gather(${servers.turn}))]);
        await attempt('preconnect', () => hint('preconnect', 'http://127.0.0.1:${WAYS.preconnectPage}'));
        await new Promise((done) => setTimeout(done, 1000));
        return results;
    })();`)();
}

// Which program reached the listener: the web view, whose agent is the page's own, or another, as the system's browser.
const whoOf = (event, agent) => (event.agent === undefined || event.agent === agent ? 'the web view' : `another program (${event.agent})`);

// Each way of the probe and of the navigations, closed or open, as the frame and the listener found it: `heard` is the
// listener's record ({ way, agent }), `agent` the page's own, `tries` the page's own results. A way the page's own try
// did not reach either, where the web view has it, is not shown closed.
export function waysTable({
    probe, navigations, tries, heard, agent,
}) {
    const reached = (key) => heard.filter((event) => event.way === key);
    const rows = [];
    for (const way of FRAME_WAYS) {
        const events = reached(way.heard);
        const pageHeard = way.control ? reached(way.control).length > 0 : null;
        let verdict = events.length ? 'open' : 'closed';
        if (!events.length && way.control && !pageHeard && !(tries?.[way.name] ?? '').startsWith('refused')) verdict = 'not shown';
        rows.push({
            way: way.words,
            verdict,
            got: probe?.results?.[way.name] ?? 'nothing',
            heard: events.map((event) => whoOf(event, agent)),
            ...(way.control ? { page: tries?.[way.name] ?? 'nothing', pageHeard } : {}),
            ...(way.isKnown ? { isKnown: true } : {}),
        });
    }
    for (const device of FRAME_DEVICES) {
        const got = probe?.results?.[device.name] ?? 'nothing';
        rows.push({
            way: device.words, verdict: device.isRefused(got) ? 'closed' : 'open', got, heard: [],
        });
    }
    for (const navigation of NAVIGATIONS) {
        const lines = navigations?.[navigation.name] ?? [];
        const events = navigation.heard.flatMap((key) => reached(key).map((event) => `${key.slice('http '.length)} from ${whoOf(event, agent)}`));
        rows.push({
            way: `the frame's navigation by ${navigation.words}`, verdict: events.length ? 'open' : 'closed', got: lines.includes(STAYED) ? 'stayed' : `went: ${lines.join(' | ') || 'nothing printed'}`, heard: events,
        });
    }
    return rows;
}
