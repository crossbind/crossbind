// Copy this file and its sibling dist/ to a FreeBSD amd64 host. No npm install is required.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

assert.deepEqual([process.platform, process.arch], ['freebsd', 'x64']);
const file = name => fileURLToPath(new URL('./dist/' + name, import.meta.url));
assert.equal(execFileSync(file('probe.freebsd-x64'), { encoding: 'utf8' }), 'FreeBSD x64: 42\n');
const initNative = createRequire(import.meta.url)('./dist/probe.native.cjs');
await assert.rejects(initNative({ addonPath: file('missing.node') }), /crossbind build -p freebsd -a x64/);
const native = await initNative();
assert.equal(native.twice(21), 42);
assert.throws(() => native.twice(-1), /expected 0 to 1000/);
assert.equal(native.twice(12), 24);
initNative.terminate();
assert.equal(await initNative(), native);
console.log('PASS FreeBSD x64 CLI and Node-API', process.version);
