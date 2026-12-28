import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { workerData } from 'node:worker_threads';

const { runProbe } = await import(pathToFileURL(workerData.script));
assert.throws(runProbe, /Missing native/);
const api = createRequire(import.meta.url)(workerData.host);
globalThis.crossbindProbe = api;
const answer = runProbe();
assert.equal(api.add(2147483647, 1), 2147483648);
for (const input of [[true, 1], [2.5, 3], [2 ** 31, 1], [NaN, 1], [0], [1, 2, 3]]) {
    assert.throws(() => api.add(...input), /int32/);
}
for (const input of ['string', new Int8Array(1), null]) assert.throws(() => api.copy(input), /Uint8Array/);
const detached = new Uint8Array(1);
detached.buffer.transfer();
assert.throws(() => api.copy(detached), /detached/);
assert.equal(api.copy(new Uint8Array()).length, 0);
const input = new Uint8Array([9, 1, 2, 3, 9]).subarray(1, 4);
const first = api.copy(input);
input.fill(0);
for (let i = 0; i < 1000; ++i) api.copy(input);
delete globalThis.crossbindProbe;
globalThis.gc();
assert.deepEqual([...first], [1, 2, 3]);
assert.deepEqual([...answer], [0xC3, 0xA7, 0, 0x61]);
