import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const code = readFileSync(new URL('bridge.js', import.meta.url), 'utf8');
function open(screenings) {
    const status = { textContent: 'WebAssembly available' };
    runInNewContext(code, { window: { screenings }, document: { getElementById: () => status } });
    return status;
}

test('the TV page sends an ArrayBuffer and waits for the native result', () => {
    const bridge = { postMessage: data => assert.deepEqual([...new Uint8Array(data)], [18, 24]) };
    const status = open(bridge);
    assert.equal(status.textContent, 'WebAssembly available');
    bridge.onmessage({ data: '42' });
    assert.match(status.textContent, /WebAssembly available .*Native check passed/);
});

test('the TV page distinguishes a missing WebView bridge from a wrong native result', () => {
    assert.match(open().textContent, /Native bridge unavailable/);
    const bridge = { postMessage() {} };
    const status = open(bridge);
    bridge.onmessage({ data: 'Expected two bytes' });
    assert.match(status.textContent, /Native check failed/);
});
