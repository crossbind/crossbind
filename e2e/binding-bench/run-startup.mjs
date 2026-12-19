// Run once per fresh Node process, separately from the steady-state loops.
// Explicit compilation avoids attributing the whole Emscripten startup to
// the Wasm engine. Restrict the constructor hook to this fixture's instance.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const path = './dist/crossbind-binding-bench-wasm-wasm32-st-release.node';
const require = createRequire(import.meta.url);
const now = () => performance.now();
const start = now();
const load = require(path + '.js');
const loaded = now();
const bytes = readFileSync(new URL(path + '.wasm', import.meta.url));
const read = now();
const compiled = await WebAssembly.compile(bytes);
const compiledAt = now();
const Original = WebAssembly.Instance;
let begin, end, ready, module;
WebAssembly.Instance = new Proxy(Original, {
    construct(target, args) {
        if (args[0] !== compiled) return Reflect.construct(target, args);
        assert.equal(begin, undefined);
        begin = now();
        const instance = Reflect.construct(target, args);
        end = now();
        return instance;
    },
});
const initializing = now();
try {
    module = await load({ getWasmFunction: () => compiled, onRuntimeInitialized() { ready = now(); } });
} finally { WebAssembly.Instance = Original; }
const initialized = now();
const firstValue = module.benchAdd(19, 23);
const first = now();
const nextValue = module.benchAdd(21, 22);
const next = now();
assert.equal(firstValue, 42);
assert.equal(nextValue, 43);
const timeline = { start, loaded, read, compiledAt, initializing, begin, end, ready, initialized, first, next };
const ms = {};
let previous = start;
for (const [name, time] of Object.entries(timeline)) {
    assert.ok(time >= previous, 'Missing or nonmonotonic stage ' + name);
    if (name !== 'start') ms[name] = time - previous;
    previous = time;
}
console.log(JSON.stringify({
    node: process.version, arch: process.arch, bytes: bytes.length,
    sha256: createHash('sha256').update(bytes).digest('hex'), timeline,
    ms: { require: ms.loaded, read: ms.read, compile: ms.compiledAt, setupProbe: ms.initializing,
        beforeInstance: ms.begin, instantiate: ms.end, afterInstance: ms.ready,
        resolveAndRestore: ms.initialized, first: ms.first, next: ms.next },
}));
