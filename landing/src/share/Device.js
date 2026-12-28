import runner from './guest.js?raw';

// This document belongs to Studio. The build runs one level deeper in an
// opaque origin. Only the fixed bootstrap goes in the URL, never project data.
const policy = [
    "default-src 'none'", "base-uri 'none'", "form-action 'none'", "connect-src 'none'",
    "script-src 'unsafe-inline' 'wasm-unsafe-eval' blob:", "style-src 'unsafe-inline' blob:",
    'img-src data: blob:', 'media-src data: blob:', 'font-src data: blob:', 'worker-src blob:',
].join('; ');
const bootstrap = '<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="' +
    policy + '"><body><script>' + runner + '</script>';

function receive(event) {
    if (event.source !== parent || event.origin !== location.origin || event.data?.type !== 'crossbind:share-files') return;
    const { files } = event.data;
    if (!(files instanceof Map) || !files.has('index.html')) return;
    removeEventListener('message', receive);
    const guest = document.createElement('iframe');
    guest.title = 'Shared build';
    guest.setAttribute('sandbox', 'allow-scripts');
    guest.referrerPolicy = 'no-referrer';
    guest.addEventListener('load', () => {
        // Opaque origins require '*'. Only this new frame gets a single transfer.
        const buffers = new Set(Array.from(files.values(), bytes => bytes.buffer));
        guest.contentWindow.postMessage(files, '*', [...buffers]);
    }, { once: true });
    guest.src = 'data:text/html;charset=utf-8,' + encodeURIComponent(bootstrap);
    document.body.replaceChildren(guest);
}

if (parent !== window) {
    addEventListener('message', receive);
    parent.postMessage({ type: 'crossbind:share-device-ready' }, location.origin);
}
