// Consume the generated entries from an installed package with no source tree.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { name } from '../addon.mjs';
import hostPlatform from './host-platform.mjs';

const root = path.resolve(import.meta.dirname, '../../..');
const native = path.resolve(import.meta.dirname, '../dist');
const wasm = path.join(root, 'examples/backend-nodejs-wasm/dist');
const matrix = 'crossbind-example-backend-nodejs-wasm-wasm-wasm32-st-release.node';

function prepare(folder, addon) {
    const pkg = path.join(folder, 'node_modules/fixture/dist');
    fs.mkdirSync(path.join(pkg, 'node'), { recursive: true });
    const exports = {};
    for (const [format, dist] of [['napi', native], ['wasm', wasm]]) {
        exports['./node/' + format] = { types: `./dist/node/${format}.d.mts`, default: `./dist/node/${format}.mjs` };
        const files = format === 'napi'
            ? [addon, name + '.native.cjs', 'node/hooks.mjs', 'node/napi.register.mjs']
            : [matrix + '.js', matrix + '.wasm'];
        for (const file of [...files, `node/${format}.d.mts`, `node/${format}.mjs`]) {
            const source = path.join(dist, file);
            if (!fs.lstatSync(source, { throwIfNoEntry: false })?.isFile()) throw new Error('Build the missing entry ' + source);
            fs.copyFileSync(source, path.join(pkg, file));
        }
    }
    fs.writeFileSync(path.join(pkg, '../package.json'), JSON.stringify({ name: 'fixture', version: '1.0.0', type: 'commonjs', exports }));
    fs.writeFileSync(path.join(folder, 'package.json'), JSON.stringify({ private: true, dependencies: { fixture: '1.0.0' } }));
    for (const file of ['native.mts', 'wasm.mts']) {
        fs.copyFileSync(path.join(import.meta.dirname, 'consumer', file), path.join(folder, file));
    }
    // The build scans .mjs files for native imports. Only the staged app has these paths.
    fs.copyFileSync(path.join(import.meta.dirname, 'consumer/imports.mjs.in'), path.join(folder, 'imports.mjs'));
    fs.copyFileSync(path.join(import.meta.dirname, 'consumer/invalid.mts.in'), path.join(folder, 'invalid.mts'));
}

export function entries({ platform, arch, runtime, docker, stage }) {
    const file = `${name}.${platform}-${arch}.node`;
    const work = fs.mkdtempSync(path.join(stage, 'consumer-'));
    const folder = docker ? '/consumer' : work;
    const paths = docker ? path.posix : path;
    const volume = paths.parse(folder).root;
    const pkg = paths.join(folder, 'node_modules/fixture/dist');
    const app = paths.join(folder, 'app/dist');
    const deno = runtime === 'deno';
    const [command, ...base] = docker ? docker(work, folder) : [runtime];
    base.push('run');
    if (deno) base.push('--cached-only', '--no-lock', '--no-prompt', '--no-remote', '--node-modules-dir=manual');
    else base.push('--no-install');
    function run(entry, flags, preload = false) {
        const args = [...base, ...(deno ? flags : [])];
        if (preload) args.push('--preload=' + paths.join(app, 'node/napi.register.mjs'));
        args.push(paths.join(folder, entry));
        // WasmFS looks up each ancestor of cwd. In Docker the consumer is the only
        // project mount. On the host keep its parent directories outside the grant.
        const cwd = deno && entry === 'wasm.mts' ? volume : folder;
        const result = spawnSync(command, args, { encoding: 'utf8', cwd: docker ? undefined : cwd, timeout: 90000 });
        if (result.error) throw result.error;
        assert.equal(result.signal, null, result.stderr);
        return result;
    }
    try {
        prepare(work, file);
        const sys = platform.startsWith('linux') ? ['--allow-sys=cpus,networkInterfaces,hostname'] : [];
        const permissions = dist => ['--allow-read=' + dist, '--allow-ffi=' + paths.join(dist, file), ...sys];
        function deniedFFI(entry, dist, preload = false) {
            const denied = run(entry, ['--allow-read=' + dist, '--deny-ffi', ...sys], preload);
            assert.notEqual(denied.status, 0);
            assert.ok(denied.stderr.includes(file) && denied.stderr.includes('--allow-ffi'), denied.stderr);
        }
        if (deno) {
            const invalid = run('invalid.mts', ['--check', '--deny-ffi']);
            assert.notEqual(invalid.status, 0);
            assert.equal(invalid.stderr.match(/TS2345/g)?.length, 5, invalid.stderr);
            assert.equal(invalid.stderr.match(/TS2322/g)?.length, 4, invalid.stderr);
            deniedFFI('native.mts', pkg);
        }
        const cpp = run('native.mts', ['--check', ...permissions(pkg)]);
        assert.equal(cpp.status, 0, cpp.stderr);
        assert.equal(cpp.stdout.trim(), 'native 42');
        const web = run('wasm.mts', ['--check', '--deny-ffi', '--allow-read=' + [docker ? folder : pkg, paths.join(volume, 'memfs')].join(',')]);
        assert.equal(web.status, 0, web.stderr);
        assert.equal(web.stdout.trim(), 'wasm J₃ * (2*J₃) = 6*J₃');
        // A register module belongs to a CLI-built app. Deno uses its npm resolver
        // for paths under node_modules, including the native files the hook proxies.
        fs.mkdirSync(path.join(work, 'app'));
        fs.renameSync(path.join(work, 'node_modules/fixture/dist'), path.join(work, 'app/dist'));
        if (deno) deniedFFI('imports.mjs', app, true);
        const hooks = run('imports.mjs', permissions(app), true);
        assert.equal(hooks.status, 0, hooks.stderr);
        assert.equal(hooks.stdout.trim(), 'hooks 42');
        console.log(`${platform}-${arch}: ${runtime} passed both TypeScript entries and native import hooks`);
    } finally {
        fs.rmSync(work, { recursive: true, force: true });
    }
}

if (import.meta.main) {
    const stage = path.join(root, '.chatgpt/validation/bun-deno');
    fs.mkdirSync(stage, { recursive: true });
    for (const runtime of ['bun', 'deno']) entries({ platform: hostPlatform(runtime), arch: process.arch, runtime, stage });
}
