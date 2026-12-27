import assert from 'node:assert/strict';
import { writeSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { name } from '../addon.mjs';

// Load the generated CommonJS entry directly. The Node import hooks are exercised
// separately by e2e/run.mjs.
const initNative = createRequire(import.meta.url)(`../dist/${name}.native.cjs`);
const missing = join(import.meta.dirname, 'missing.node');
await assert.rejects(initNative({ addonPath: missing }), /cannot load .*missing\.node.*crossbind build/);

const native = await initNative();
assert.equal(native.ConfOps.echo('merhaba ✓'), 'merhaba ✓');
assert.throws(() => native.ConfOps.checkedSqrt(-1), /sqrt of negative/);
assert.equal(native.ConfOps.checkedSqrt(9), 3);
assert.equal(native.doubleIt(21), 42);
assert.throws(() => native.checkedParse('x'), /invalid digit/);
assert.equal(native.confRsBytesSum(new Uint8Array([9, 1, 2, 255, 9]).subarray(1, 4)), 258);
assert.deepEqual(native.confRsBytesMake(3), new Uint8Array([0, 1, 2]));

initNative.terminate();
assert.equal(await initNative(), native);
const runtime = process.versions.deno ? 'deno' : process.versions.bun ? 'bun' : 'node';
const exit = process.argv[2] ?? 'natural';
process.once('exit', () => writeSync(1, `ok: ${runtime} native ${exit} exit\n`));
if (exit === 'explicit') process.exit(0);
