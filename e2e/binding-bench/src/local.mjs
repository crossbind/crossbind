import { summary } from './measure.mjs';

// Give the browser UMD bundle its own global object. Both realms run on the
// same WebView thread. Never replace the app's Crossbind or wait on Hermes.
export async function withLocalWasm(use) {
    const frame = document.createElement('iframe');
    frame.hidden = true;
    const start = performance.now();
    document.body.append(frame);
    try {
        const script = frame.contentDocument.createElement('script');
        script.src = new URL('./local/crossbind.js', location.href).href;
        await new Promise((resolve, reject) => {
            script.onload = resolve;
            script.onerror = () => reject(Error('Local runtime failed'));
            frame.contentDocument.head.append(script);
        });
        const loaded = performance.now();
        console.log('BINDING_STAGE local script');
        const response = await fetch('./local/crossbind.wasm');
        if (!response.ok) throw Error('Local Wasm unavailable');
        const bytes = await response.arrayBuffer();
        const received = performance.now();
        const wasm = await WebAssembly.compile(bytes);
        const compiled = performance.now();
        console.log('BINDING_STAGE local compiled');
        const module = await frame.contentWindow.initNative({ useWorker: false, getWasmFunction: () => wasm });
        const ready = performance.now();
        return await use(module, { loadMs: loaded - start, fetchMs: received - loaded,
            compileMs: compiled - received, initMs: ready - compiled });
    } finally { frame.remove(); }
}

export function localWasm() {
    return withLocalWasm((module, timings) => {
        const ready = performance.now();
        const first = module.benchAdd(17, 25);
        if (first !== 42) throw Error('Expected direct Wasm value');
        const firstMs = performance.now() - ready;
        const callback = (a, b) => a + b;
        try {
            if (module.benchCallback(callback, 17, 25) !== 42) throw Error('Missing callback result');
        } finally { module.releaseCallback(callback); }
        const counter = new module.BenchCounter(41);
        try {
            if (counter.increment(1) !== 42) throw Error('Expected direct Wasm method');
        } finally { counter.delete(); }
        let failed = false;
        try { module.benchFail(); } catch (error) { failed = String(error).includes('bench failure'); }
        if (!failed) throw Error('Expected synchronous exception');
        const batch = 65536;
        const durations = [];
        for (let i = -2; i < 21; ++i) {
            let sum = 0;
            const before = performance.now();
            for (let n = 0; n < batch; n++) sum += module.benchAdd(n, 2);
            const duration = performance.now() - before;
            if (sum !== (batch / 2) * (batch + 3)) throw Error('Bad add checksum');
            if (i >= 0) durations.push(duration * 1000 / batch);
        }
        return { target: 'webview-local-wasm', ...timings, firstMs,
            mode: 'sync', add: { batch, ...summary(durations) } };
    });
}
