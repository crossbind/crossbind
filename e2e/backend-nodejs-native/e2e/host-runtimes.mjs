// On a Windows or macOS runner, restore this fixture's native addon + .native.cjs
// and examples/backend-nodejs-wasm/dist. Only Bun, Deno and Node are needed on PATH.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { name } from '../addon.mjs';
import hostPlatform from './host-platform.mjs';

export function exercise({ platform, arch, runtime, docker }) {
    const paths = docker ? path.posix : path;
    const root = docker ? '/suite' : path.resolve(import.meta.dirname, '../../..');
    const folder = paths.join(root, 'e2e/backend-nodejs-native');
    const dist = paths.join(folder, 'dist');
    const addon = paths.join(dist, `${name}.${platform}-${arch}.node`);
    const deno = runtime === 'deno';
    const cwd = deno || docker ? paths.parse(root).root : paths.join(folder, 'e2e');
    const [command, ...base] = docker ?? [runtime];
    base.push('run');
    if (deno) base.push('--cached-only', '--node-modules-dir=manual', '--no-lock', '--no-prompt');

    function run(script, args, permissions, denied = false) {
        const entry = paths.join(folder, 'e2e', script + '.mjs');
        const argv = [...base, ...(deno ? permissions : []), entry, ...args];
        // WasmFS checks every parent of the working directory. Start Deno at
        // the volume root to keep permissions narrow and test a subdirectory in Bun.
        const child = spawnSync(command, argv, { cwd: docker ? undefined : cwd, encoding: 'utf8', timeout: 90000 });
        if (child.error) throw child.error;
        assert.equal(child.signal, null, child.stderr);
        if (denied) {
            assert.notEqual(child.status, 0);
            assert.ok(child.stderr.includes(addon), child.stderr);
            assert.match(child.stderr, /crossbind: cannot load .*--allow-ffi/);
            return;
        }
        assert.equal(child.status, 0, child.stderr);
        return child.stdout.trim();
    }

    const scripts = [paths.join(folder, 'e2e'), paths.join(folder, 'addon.mjs')];
    const read = ['--allow-read=' + [dist, ...scripts].join(',')];
    // Linux's glibc detection reads process.report, which requires these queries in Deno.
    if (platform.startsWith('linux')) read.push('--allow-sys=cpus,networkInterfaces,hostname');
    const ffi = [...read, '--allow-ffi=' + addon];
    if (deno) run('direct', [], [...read, '--deny-ffi'], true);
    for (const exit of ['natural', 'explicit']) {
        assert.equal(run('direct', [exit], ffi), `ok: ${runtime} native ${exit} exit`);
    }
    const example = paths.join(root, 'examples/backend-nodejs-wasm/dist');
    const wasm = ['--allow-read=' + [example, ...scripts, paths.join(cwd, 'memfs')].join(','), '--deny-ffi'];
    for (const mode of ['native', 'wasm']) {
        const result = run('runtime-worker', [mode, arch, platform], mode === 'native' ? ffi : wasm);
        assert.equal(result, `ok: ${platform}-${arch} ${mode} worker ${mode === 'native' ? 'refused' : 'ran'}, reloaded`);
        console.log(runtime, result);
    }
}

if (import.meta.main) {
    for (const runtime of ['bun', 'deno']) exercise({ platform: hostPlatform(runtime), arch: process.arch, runtime });
}
