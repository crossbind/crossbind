// Run separately from the page tests with node e2e/platform-web/bindings/run.mjs.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { isMainThread, Worker, workerData } from 'node:worker_threads';

export async function checkBindings(bundle) {
    const worker = new Worker(new URL(import.meta.url), { workerData: bundle.href });
    const [code] = await once(worker, 'exit');
    assert.equal(code, 0);
}

if (isMainThread && import.meta.main) {
    const bundle = new URL('./dist/offline/', import.meta.url);
    const manifest = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(readFileSync(manifest, 'utf8')).bin.crossbind, manifest));
    execFileSync(process.execPath, [cli, 'build'], { cwd: import.meta.dirname, stdio: 'inherit' });
    assert.deepEqual(readdirSync(bundle).sort(), ['crossbind.js', 'crossbind.wasm']);
    await checkBindings(bundle);
    console.log('PASS wasm32/st C++ and Rust in a DOM-free Node worker');
} else if (!isMainThread) {
    const bundle = new URL(workerData);
    assert.equal(globalThis.document, undefined);
    assert.equal(globalThis.window, undefined);
    globalThis.fetch = () => assert.fail('The worker must use only packaged bytes.');
    globalThis.Worker = class { constructor() { assert.fail('The host already runs in a worker.'); } };

    await import(new URL('crossbind.js', bundle));
    const { initNative } = globalThis.Crossbind;
    const wasm = await WebAssembly.compile(readFileSync(new URL('crossbind.wasm', bundle)));
    const start = opfs => initNative({ getWasmFunction: () => wasm, useWorker: false, fs: { opfs } });
    const native = await start(false);
    assert.equal(native.getDefaultPath(), '/memfs');
    assert.throws(() => native.getFinalPath('/opfs/test'), /OPFS is disabled/);

    const text = 'İstanbul ✓ 🦀';
    for (const language of ['cpp', 'rust']) {
        assert.equal(native[language + 'Echo'](text), text);
        assert.throws(() => native[language + 'Half'](3), /expected an even number/);
        assert.equal(native[language + 'Half'](84), 42);
    }
    const bytes = new Uint8Array([7, 1, 0, 255, 9]).subarray(1, 4);
    const returned = native.rustBytes(bytes);
    assert.deepEqual(returned, new Uint8Array([1, 0, 255]));
    const vector = native.toVector('VectorUChar', returned);
    try {
        assert.equal(native.cppByteSum(vector), 256);
    } finally {
        vector.delete();
    }
    initNative.terminate();

    // A Node worker has no browser WorkerGlobalScope, even when the caller explicitly requests OPFS.
    const direct = await start(true);
    assert.throws(() => direct.getFinalPath('/opfs/test'), /Enable useWorker/);
    initNative.terminate();
}
