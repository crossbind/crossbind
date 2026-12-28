// Bundled separately and imported only inside the opaque sandbox. The project's
// native UI imports resolve to this very module, using the real page API.
import { linkImports, prepareModules } from '../../../tooling/learn/src/modules.js';
import { editorFor, keyboardMode, returnKey, typeKey } from '../../../extensions/app/src/web/editing.js';
import { systemSettings } from '../../../extensions/app/src/web/system.js';
export * from '../../../extensions/native-ui/page.js';

const blob = (code) => URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));

function transport(port) {
    let sequence = 0;
    const pending = new Map();
    port.onmessage = ({ data }) => {
        const call = pending.get(data.id);
        if (!call) return;
        if (data.type === 'event') {
            call.onMessage?.(data.message);
            return;
        }
        if (data.type === 'error') call.reject(new Error(data.error));
        else call.resolve(data.value);
    };
    return async (name, options, { signal, onMessage } = {}) => {
        signal?.throwIfAborted();
        const id = ++sequence;
        const abort = () => port.postMessage({ type: 'abort', id });
        signal?.addEventListener('abort', abort, { once: true });
        try {
            return await new Promise((resolve, reject) => {
                pending.set(id, { resolve, reject, onMessage });
                port.postMessage({ type: 'call', id, name, options });
            });
        } finally {
            pending.delete(id);
            signal?.removeEventListener('abort', abort);
        }
    };
}

function show(value) {
    if (value instanceof Error || typeof value !== 'object') return String(value);
    try {
        return JSON.stringify(value);
    } catch {
        return String(value);
    }
}

// Reuse the console runner's prebuilt SQLite bindings. Only the device can
// load the fixed sample resources, the guest receives bytes and module text.
async function mountSQLite({ js, wasm, imports }, urls) {
    const compiled = await WebAssembly.compile(wasm);
    await new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.onload = resolve;
        script.onerror = () => reject(new Error('SQLite loader failed.'));
        script.src = blob(js);
        document.head.append(script);
    });
    globalThis[Symbol.for('crossbind.playground.native')] = await globalThis.Crossbind.initNative({
        useWorker: false, getWasmFunction: () => compiled,
    });
    const [entry, ...proxies] = prepareModules({ imports, token: 'sqlite', code: '' });
    const native = blob(entry);
    imports.natives.forEach(({ specifiers }, index) => {
        const proxy = blob(proxies[index].replace('sqlite:0', native));
        for (const name of specifiers) urls.set(name, proxy);
    });
}

// Keep actual editing and selection in the guest. Only the keyboard layout
// and return hint travel out to the enclosing simulated device.
function inputMethod(port, settings) {
    const frame = { dataset: settings };
    const system = systemSettings(frame);
    const scheme = () => { document.documentElement.style.colorScheme = frame.dataset.theme; };
    scheme();
    const active = () => editorFor(document.activeElement);
    function focus() {
        const field = active();
        port.postMessage(field
            ? { type: 'editor', active: true, action: returnKey(field), mode: keyboardMode(field) }
            : { type: 'editor', active: false });
    }
    addEventListener('focusin', focus, true);
    addEventListener('focusout', () => setTimeout(focus, 0), true);
    addEventListener('click', focus, true);
    addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && !event.isComposing) active()?.blur();
    });
    port.addEventListener('message', ({ data }) => {
        if (data.type === 'preferences') {
            frame.dataset = data.settings;
            scheme();
            system.update();
            return;
        }
        const field = active();
        if (data.type !== 'key' || !field) return;
        if (data.key === 'Dismiss') field.blur();
        else if (data.key === 'Reveal') field.scrollIntoView({ block: 'nearest' });
        else typeKey(field, data.key);
    });
    port.start();
}

export async function start(port, { files, device, sqlite, settings }, runtime) {
    const report = (stream) => (...args) => port.postMessage({
        type: 'log', stream, text: args.map(show).join(' ').slice(0, 4000),
    });
    globalThis.console = { log: report('log'), info: report('log'), debug: report('log'), warn: report('warn'), error: report('error') };
    globalThis.process = { env: { CROSSBIND_PLATFORM: device?.platform, CROSSBIND_SITE_DEMO: true } };
    if (device) {
        globalThis.__crossbind_device = device;
        globalThis.__crossbind_page_api = { app: transport(port), takesMessages: true };
    }
    inputMethod(port, settings);
    const template = document.createElement('template');
    template.innerHTML = files['index.html'];
    for (const node of template.content.querySelectorAll('link,script,base,meta')) node.remove();
    const style = document.createElement('style');
    style.textContent = files['style.css'];
    document.head.append(style);
    document.body.replaceChildren(template.content);
    const urls = new Map([
        ['@crossbind/extension-native-ui/page', runtime],
        ['/crossbind.js', blob('')],
    ]);
    if (sqlite) {
        try {
            await mountSQLite(sqlite, urls);
        } catch (error) {
            console.warn(error);
        }
    }
    const loading = new Set();
    function resolve(name) {
        if (urls.has(name)) return urls.get(name);
        if (!name.startsWith('./')) return null;
        if (loading.has(name)) throw new Error('Circular import: ' + name);
        const file = name.slice(2);
        if (!Object.hasOwn(files, file) || !file.endsWith('.js')) throw new Error('Missing module: ' + name);
        loading.add(name);
        const url = blob(linkImports(files[file], resolve));
        loading.delete(name);
        urls.set(name, url);
        return url;
    }
    await import(/* @vite-ignore */ resolve('./main.js'));
}
