import runtime from 'virtual:playground-guest';
import documentSource from './guest.html?raw';
import { hasPrebuilt, loadPrebuilt } from '../../../tooling/learn/src/prebuilt.js';
import { samplePrebuilt } from '../demos.js';
import { findApp } from './apps.js';
import { connectGuest } from './bridge.js';
import { fromFrame } from './preview.js';
import './DeviceOutput.css';

const example = findApp(new URLSearchParams(location.search).get('example'));
const error = document.querySelector('[role=alert]');
const root = document.querySelector('main');
let dispose;
let current;
let sqlite;

function preferences() {
    const { language, direction, scale, contrast, motion } = window.frameElement?.dataset ?? {};
    return {
        language: language || navigator.language, direction, scale, contrast, motion,
        theme: matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    };
}

function connectInput(frame, port) {
    frame.dataset.playground = '';
    const focus = (active) => frame.dispatchEvent(new CustomEvent('crossbind:guest-focus', { bubbles: true, detail: active }));
    const key = (event) => port.postMessage({ type: 'key', key: event.detail });
    const input = ({ data }) => {
        if (data?.type !== 'editor' || !frame.isConnected) return;
        if (!data.active) return focus(false);
        if (document.activeElement !== frame) return;
        frame.inputMode = data.mode;
        frame.enterKeyHint = data.action === 'return' ? 'enter' : data.action;
        focus(true);
    };
    const update = () => port.postMessage({ type: 'preferences', settings: preferences() });
    const observer = new MutationObserver(update);
    if (window.frameElement) observer.observe(window.frameElement, {
        attributes: true, attributeFilter: ['style', 'data-language', 'data-direction', 'data-scale', 'data-contrast', 'data-motion'],
    });
    frame.addEventListener('crossbind:virtual-key', key);
    port.addEventListener('message', input);
    return () => {
        observer.disconnect();
        frame.removeEventListener('crossbind:virtual-key', key);
        port.removeEventListener('message', input);
        focus(false);
    };
}

async function launch({ id, files, revision }) {
    const sample = findApp(id);
    if (!sample || revision === current || !Number.isSafeInteger(revision)) return;
    current = revision;
    dispose?.();
    error.hidden = true;
    document.title = sample.title;
    const frame = document.createElement('iframe');
    frame.title = sample.title;
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.srcdoc = documentSource;
    const { port1, port2 } = new MessageChannel();
    const log = (stream, text) => {
        if (stream === 'error') {
            error.textContent = text;
            error.hidden = false;
        }
        if (!example) window.parent.postMessage({ type: 'crossbind:playground-log', revision, stream, text }, location.origin);
    };
    const disconnect = connectGuest(port1, globalThis.__crossbind_page_api?.app, log);
    const blur = connectInput(frame, port1);
    dispose = () => { blur(); disconnect(); };
    frame.addEventListener('load', async () => {
        const prebuilt = id === 'catalog' && samplePrebuilt('sqlite');
        if (hasPrebuilt(prebuilt)) {
            sqlite ??= loadPrebuilt(prebuilt).catch((reason) => {
                log('warn', reason.message);
                return null;
            });
        }
        const module = prebuilt && await sqlite;
        if (revision !== current) return;
        // Opaque sandbox origins require '*'. Send once, to this new private
        // frame only. All subsequent communication uses its own MessagePort.
        frame.contentWindow.postMessage({
            runtime, files, sqlite: module, device: globalThis.__crossbind_device, settings: preferences(),
        }, '*', [port2]);
    }, { once: true });
    root.replaceChildren(frame);
}

if (example) {
    launch({ id: example.id, files: example.project.files, revision: 0 });
} else if (window.parent !== window) {
    addEventListener('message', (event) => {
        if (fromFrame(event, window.parent, location.origin) === 'crossbind:playground-project') launch(event.data);
    });
    window.parent.postMessage({ type: 'crossbind:playground-ready' }, location.origin);
}
