// Firefox lists both dependencies in background.scripts. Chrome imports them synchronously.
if (typeof globalThis.importScripts === 'function') globalThis.importScripts('worker.js', 'bindings/crossbind.js');

const api = (globalThis.browser ?? globalThis.chrome).runtime;
const boot = crypto.randomUUID();
let pending;

async function load() {
    let bytes;
    try {
        const response = await fetch(api.getURL('bindings/crossbind.wasm'), { cache: 'no-store' });
        if (!response.ok) throw new Error('HTTP ' + response.status);
        // Gecko may only surface a missing extension file when reading the body.
        bytes = await response.arrayBuffer();
    } catch (cause) {
        throw new Error('Cannot read crossbind.wasm', { cause });
    }
    if (!WebAssembly.validate(bytes)) throw new Error('Invalid crossbind.wasm');
    const module = await WebAssembly.compile(bytes);
    return globalThis.Crossbind.initNative({ getWasmFunction: () => module, useWorker: false, fs: { opfs: false } });
}

async function call({ language, value, text, bytes }) {
    if (!['cpp', 'rust'].includes(language) || !Number.isInteger(value) || value < -2147483648 || value > 2147483647 ||
        typeof text !== 'string' || !Array.isArray(bytes) || !bytes.every(n => Number.isInteger(n) && n >= 0 && n <= 255)) {
        throw new Error('Expected a language, signed 32-bit integer, text and byte array');
    }
    // Concurrent callers share initialization. A failed load must not poison the next call.
    pending ??= load().catch(error => {
        pending = undefined;
        globalThis.Crossbind.initNative.terminate();
        throw error;
    });
    const native = await pending;
    const half = native[language + 'Half'](value);
    const echo = native[language + 'Echo'](text);
    const input = new Uint8Array(bytes);
    if (language === 'rust') return { half, echo, bytes: Array.from(native.rustBytes(input)) };
    const vector = native.toVector('VectorUChar', input);
    try {
        return { half, echo, sum: native.cppByteSum(vector) };
    } finally {
        vector.delete();
    }
}

api.onMessage.addListener((message, sender, reply) => {
    if (message?.type !== 'bindings') return;
    call(message).then(value => reply({ boot, ...value }), error => reply({ boot, error: error.message }));
    return true;
});
