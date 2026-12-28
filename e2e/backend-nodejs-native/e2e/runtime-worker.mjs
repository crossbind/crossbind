import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { parse, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { isMainThread, parentPort, Worker, workerData } from 'node:worker_threads';
import { name } from '../addon.mjs';

const mode = isMainThread ? process.argv[2] : workerData;
const native = mode === 'native';
const load = createRequire(import.meta.url);
const init = native
    ? load(`../dist/${name}.native.cjs`)
    : load('../../../examples/backend-nodejs-wasm/dist/crossbind-example-backend-nodejs-wasm-wasm-wasm32-st-release.node.js');
const answer = 'J₃ * (2*J₃) = 6*J₃';
function check(module) {
    assert.equal(native ? module.doubleIt(21) : module.Native.sample(), native ? 42 : answer);
    if (!native) {
        const cwd = process.cwd();
        const expected = process.platform === 'win32' ? '/' + cwd.slice(parse(cwd).root.length).replaceAll(sep, '/') : cwd;
        assert.equal(module.FS.cwd(), expected);
        if (expected !== '/') {
            const source = readFileSync(fileURLToPath(import.meta.url), 'utf8');
            assert.equal(module.FS.readFile('runtime-worker.mjs', { encoding: 'utf8' }), source);
        }
    }
}

if (isMainThread) {
    const platform = process.argv[4];
    assert.equal(process.platform, platform === 'linuxmusl' ? 'linux' : platform);
    assert.equal(process.arch, process.argv[3]);
    if (native && process.platform === 'linux') {
        assert.equal(Boolean(process.report.getReport().header.glibcVersionRuntime), platform === 'linux');
    }
    check(await init());
    const result = await new Promise((resolve, reject) => {
        const worker = new Worker(new URL(import.meta.url), { workerData: mode });
        worker.once('message', resolve);
        worker.once('error', reject);
        worker.once('exit', code => reject(new Error(`Worker exited without a result (${code})`)));
    });
    assert.equal(result, native ? 'refused' : answer);
    init.terminate();
    check(await init());
    console.log(`ok: ${platform}-${process.arch} ${mode} worker ${native ? 'refused' : 'ran'}, reloaded`);
} else if (native) {
    // A second environment must not register the same native bindings over the first one.
    await assert.rejects(init(), /another Node environment.*worker_threads are not supported/);
    parentPort.postMessage('refused');
} else {
    const module = await init();
    check(module);
    parentPort.postMessage(module.Native.sample());
}
