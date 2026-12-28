import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { join, parse, resolve } from 'node:path';
import { name } from '../addon.mjs';

// Build this fixture for the host and examples/backend-nodejs-wasm before running.
const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const addon = join(dist, `${name}.${process.platform}-${process.arch}.node`);
const wasm = resolve(root, '../../examples/backend-nodejs-wasm');

function run(entry, read, ffi, cwd = root) {
    const child = spawnSync('deno', [
        'run', '--cached-only', '--no-lock', '--no-prompt', '--node-modules-dir=manual',
        `--allow-read=${read.join(',')}`, ffi, entry,
    ], { cwd, encoding: 'utf8', timeout: 30000 });
    if (child.error) throw child.error;
    assert.equal(child.signal, null, child.stderr);
    return child;
}

const direct = (ffi) => run(join(import.meta.dirname, 'direct.mjs'), [dist, import.meta.dirname], ffi);
const denied = direct('--deny-ffi');
assert.notEqual(denied.status, 0);
assert.ok(denied.stderr.includes(addon), denied.stderr);
assert.match(denied.stderr, /crossbind: cannot load .*--allow-ffi/);
const native = direct(`--allow-ffi=${addon}`);
assert.equal(native.status, 0, native.stderr);
assert.equal(native.stdout.trim(), 'ok: deno native natural exit');

// WasmFS probes /memfs and walks every component of process.cwd() at startup.
// Starting at the filesystem root avoids granting read access to the project's ancestors.
const web = run(join(wasm, 'src/index.mjs'), [join(wasm, 'dist'), '/memfs'], '--deny-ffi', parse(wasm).root);
assert.equal(web.status, 0, web.stderr);
assert.match(web.stdout, /J₃ \* \(2\*J₃\) = 6\*J₃/);
console.log('ok: Deno denied FFI, single-file FFI and Wasm without FFI');
