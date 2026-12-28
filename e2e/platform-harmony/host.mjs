import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire, registerHooks } from 'node:module';

const require = createRequire(import.meta.url);
const probe = new URL('./dist/entry/src/main/ets/Probe.ets', import.meta.url);
const modules = new Map();
for (const lang of ['cpp', 'rust']) {
    const path = './dist/host/' + lang + 'probe.node';
    modules.set('lib' + lang + 'probe.so', new URL(path, import.meta.url).href);
    const { add, copy } = require(path);
    assert.equal(add(-5, 47), 42);
    assert.equal(add(2147483647, 2147483647), 4294967294);
    assert.equal(add(-2147483648, -2147483648), -4294967296);
    for (const args of [[], [1], [1, 2, 3], ['1', 2], [1, 1n]]) assert.throws(() => add(...args), TypeError);
    for (const bad of [NaN, Infinity, -0.5, 2147483648, -2147483649]) assert.throws(() => add(bad, 0), RangeError);
    for (const bad of [undefined, 'ok', new Uint8Array(1), {}]) assert.throws(() => copy(bad), TypeError);
    const detached = new ArrayBuffer(4);
    structuredClone(detached, { transfer: [detached] });
    assert.throws(() => copy(detached), TypeError);
    assert.equal(copy(new ArrayBuffer(0)).byteLength, 0);
    const bytes = new TextEncoder().encode('İzmir\0🌊');
    const a = new Uint8Array(copy(bytes.buffer));
    const b = new Uint8Array(copy(bytes.buffer));
    bytes.fill(0);
    a.fill(1);
    global.gc();
    assert.equal(new TextDecoder().decode(b), 'İzmir\0🌊');
}

// Execute just the TypeScript subset used by this .ets sample. The actual ArkTS compiler is part of the SDK.
const hooks = registerHooks({
    resolve(id, context, next) {
        if (context.parentURL === probe.href && modules.has(id)) {
            return { shortCircuit: true, url: modules.get(id), format: 'addon' };
        }
        return next(id, context);
    },
    load(url, context, next) {
        if (url === probe.href) return { shortCircuit: true, format: 'module-typescript', source: readFileSync(probe) };
        return next(url, context);
    },
});
try {
    assert.equal((await import(probe)).runProbe(), 42);
} finally {
    hooks.deregister();
}
console.log('PASS host Node-API C++ and Rust on ' + process.platform + '-' + process.arch);
