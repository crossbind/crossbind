import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { runtimeFor, verify } from './simulate.mjs';

const script = readFileSync(new URL('./web/probe.js', import.meta.url), 'utf8');
const results = value => ({ cpp: value ^ 42, rust: (value + 42) | 0 });

// Run the bundled script with the reply interface WebKit exposes to JavaScript.
function page(postMessage, verification) {
    const nodes = { result: {}, next: {}, invalid: {} };
    nodes.ready = runInNewContext(script, {
        document: { getElementById: id => nodes[id] },
        window: postMessage ? { webkit: { messageHandlers: { probe: { postMessage }, verification } } } : {},
    });
    return nodes;
}

test('the visionOS page reports a rejected reply and can call again', async () => {
    const seen = [];
    const { result, ready, next, invalid } = page(async value => {
        seen.push(value);
        if (!Number.isInteger(value)) throw new Error('Expected a signed 32-bit integer.');
        return results(value);
    });
    await ready;
    assert.equal(result.textContent, 'C++ 42 · Rust 42');
    await invalid.onclick();
    assert.equal(result.textContent, 'Error: Expected a signed 32-bit integer.');
    await next.onclick();
    assert.equal(result.textContent, 'C++ 43 · Rust 43');
    assert.deepEqual(seen, [0, 1.5, 1]);
});

test('a late WebKit reply cannot overwrite the latest result', async () => {
    const first = Promise.withResolvers();
    const { next, result, ready } = page(value => value ? results(value) : first.promise);
    await next.onclick();
    first.reject(new Error('Delayed failure'));
    await ready;
    assert.equal(result.textContent, 'C++ 43 · Rust 43');
});

test('opening without a native channel explains what is missing', async () => {
    const { ready, result } = page();
    await ready;
    assert.equal(result.textContent, 'Error: The native probe is unavailable.');
});

test('the simulator page checks invalid numbers, booleans and strings before reporting recovery', async () => {
    let report;
    const calls = [];
    const { ready } = page(value => {
        calls.push(value);
        if (!Number.isInteger(value) || (value | 0) !== value) throw new Error('Expected a signed 32-bit integer.');
        return results(value);
    }, { postMessage(value) { report = structuredClone(value); } });
    await ready;
    assert.deepEqual(calls, [0, 1.5, 2147483648, true, '0', 2, 2147483647]);
    verify(report, true);
    assert.throws(() => verify({ ...report, invalid: [] }, true), assert.AssertionError);
    assert.throws(() => verify({ ...report, recovered: 'C++ 40 · Rust 40' }, true), assert.AssertionError);
    assert.throws(() => verify({ ...report, boundary: 'C++ 2147483605 · Rust 2147483689' }, true), assert.AssertionError);
});

test('a simulator run never substitutes an iPhone for a missing target runtime', () => {
    const runtime = (name, version, isAvailable = true) => ({
        name: name + ' ' + version, version, isAvailable,
        supportedDeviceTypes: [{ identifier: name === 'iOS' ? 'iPhone-16-Pro' : 'other' }],
    });
    const installed = [runtime('iOS', '18.5'), runtime('iOS', '27.0'), runtime('visionOS', '27.0', false)];
    for (const sdk of ['xrsimulator', 'watchsimulator', 'appletvsimulator']) {
        assert.throws(() => runtimeFor(sdk, undefined, installed), /No installed/);
    }
    assert.throws(() => runtimeFor('iphonesimulator', '18.0', installed), /No installed/);
    assert.equal(runtimeFor('iphonesimulator', '18.5', installed).runtime.name, 'iOS 18.5');
    assert.equal(runtimeFor('iphonesimulator', undefined, installed).runtime.name, 'iOS 27.0');
});
