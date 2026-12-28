import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { cli } from './build.mjs';
import config from './crossbind.config.mjs';
import { rollup } from './linux/run.mjs';
import { checkHandler, hostTool, verifiedArchive } from '../../extensions/fastly/compile.js';
import fastly from '@crossbind/extension-fastly';

const [extension] = config.extensions;
const target = {
    platform: 'fastly', arch: 'wasm32', machine: extension.platform.machines.wasm32, threading: 'st', buildType: 'release',
};

test('Fastly outputs use only the opt-in preview 1 machine and do not claim JS bindings', () => {
    assert.equal(extension.contract, 13);
    assert.deepEqual(config.platforms, ['fastly']);
    assert.equal(extension.platform.toolchain().triple, 'wasm32-wasip1');
    for (const name of config.output) {
        const spec = extension.outputs[name];
        assert.equal(spec.runsOn(target), true);
        assert.equal(spec.binding, undefined);
        for (const other of [{ platform: 'wasi' }, { arch: 'wasm64' }, { machine: { variant: 'wasip3' } },
            { threading: 'mt' }, { buildType: 'debug' }]) {
            assert.equal(spec.runsOn({ ...target, ...other }), false);
        }
        const inputs = spec.inputs({ project: { root: import.meta.dirname, name: config.name } });
        const files = name === 'fastly-cpp' ? ['main.cpp'] : ['main.rs', 'Cargo.toml', 'Cargo.lock'];
        assert.deepEqual(inputs, ['fastly.toml', ...files].map(file => join(import.meta.dirname, file)));
    }
});

test('reject components and ordinary Wasm without the Fastly HTTP ABI before packing', () => {
    assert.throws(() => checkHandler(Buffer.of(0, 97, 115, 109, 13, 0, 1, 0)), /core Wasm module/);
    assert.throws(() => checkHandler(Buffer.of(0, 97, 115, 109, 1, 0, 0, 0)), /send_downstream/);
    // A valid module with the right names but an i32 global instead of the required function.
    const name = text => [text.length, ...Buffer.from(text)];
    const imports = [1, ...name('fastly_http_resp'), ...name('send_downstream'), 3, 127, 0];
    const bytes = Buffer.from([
        0, 97, 115, 109, 1, 0, 0, 0, 1, 4, 1, 96, 0, 0, 2, imports.length, ...imports,
        3, 2, 1, 0, 7, 10, 1, ...name('_start'), 0, 0, 10, 4, 1, 2, 0, 11,
    ]);
    assert.equal(WebAssembly.validate(bytes), true);
    assert.throws(() => checkHandler(bytes), /send_downstream/);
});

test('prebuilt handlers opt in with just a manifest and project-local Wasm file', () => {
    using temp = fs.mkdtempDisposableSync(join(import.meta.dirname, '.test-prebuilt-'));
    const root = temp.path;
    const project = { root, name: 'prebuilt' };
    const manifest = join(root, 'fastly.toml');
    const source = join(root, 'handlers/server.wasm');
    fs.mkdirSync(join(root, 'handlers'));
    fs.writeFileSync(manifest, 'name = "prebuilt"\nmanifest_version = 3\nlanguage = "other"\n');
    fs.writeFileSync(source, 'not a module');
    assert.equal(extension.outputs['fastly-wasm'], undefined);
    const output = wasm => fastly({ wasm }).outputs['fastly-wasm'];
    const spec = output('handlers/server.wasm');
    const inputs = spec.inputs({ project });
    assert.deepEqual(inputs, [manifest, source]);
    assert.equal(spec.runsOn(target), true);
    assert.equal(spec.runsOn({ ...target, threading: 'mt' }), false);
    assert.throws(() => spec.build({ inputs, project, work: root }), /core Wasm module/);
    assert.equal(fs.existsSync(join(root, 'handler.wasm')), false);
    for (const file of [null, 1, 'server.cpp', 'file:handler.wasm', '..\\other.wasm']) {
        assert.throws(() => output(file), /project-relative/);
    }
    for (const file of ['/outside.wasm', '../outside.wasm', 'handlers/../server.wasm']) {
        assert.throws(() => output(file).inputs({ project }), /input path/);
    }
    fs.symlinkSync(source, join(root, 'linked.wasm'));
    fs.symlinkSync(join(root, 'handlers'), join(root, 'linked'));
    for (const file of ['missing.wasm', 'linked.wasm', 'linked/server.wasm']) {
        assert.throws(() => output(file).inputs({ project }), /regular file/);
    }
    fs.writeFileSync(manifest, 'name = "different-project"\n');
    assert.throws(() => spec.inputs({ project }), /must name/);
});

test('custom source paths and extra files enter the cache key for source builds only', () => {
    using temp = fs.mkdtempDisposableSync(join(import.meta.dirname, '.test-inputs-'));
    const root = temp.path;
    const project = { root, name: 'service' };
    const options = { cpp: 'src/http.cc', rust: 'src/http.rs', wasm: 'bin/main.wasm', inputs: ['src/api.hpp'] };
    const { outputs } = fastly(options);
    const files = ['fastly.toml', options.cpp, options.rust, options.wasm, ...options.inputs, 'Cargo.toml', 'Cargo.lock'];
    fs.mkdirSync(join(root, 'src'));
    fs.mkdirSync(join(root, 'bin'));
    for (const file of files) fs.writeFileSync(join(root, file), '');
    fs.writeFileSync(join(root, 'fastly.toml'), "manifest_version=3 # Compute\nname='service'\nlanguage='other'\n");
    for (const [name, expected] of [
        ['cpp', [options.cpp, ...options.inputs]],
        ['rust', [options.rust, 'Cargo.toml', 'Cargo.lock', ...options.inputs]],
        ['wasm', [options.wasm]],
    ]) {
        assert.deepEqual(outputs['fastly-' + name].inputs({ project }), ['fastly.toml', ...expected].map(file => join(root, file)));
    }
    fs.symlinkSync('src', join(root, 'external'));
    assert.throws(() => fastly({ cpp: 'external/http.cc' }).outputs['fastly-cpp'].inputs({ project }), /regular file/);
    assert.throws(() => fastly({ ...options, inputs: ['external/api.hpp'] }).outputs['fastly-cpp'].inputs({ project }), /regular file/);
    for (const invalid of [
        { cpp: 'src/http.rs' }, { rust: null }, { cpp: 'C:\\path.cpp' }, { inputs: 'file' },
        { inputs: ['../outside'] }, { inputs: ['.env'] }, { rust: 'node_modules/api.rs' }, { cpp: 'src//foo.cpp' },
        { inputs: ['main.cpp'] }, { inputs: ['src/a.hpp', 'src/A.hpp'] }, { inputs: ['Cargo.lock'] },
    ]) assert.throws(() => fastly(invalid), /project-relative|input path/);
});

test('Fastly rejects a missing or ambiguous top-level identity before the CLI can run', () => {
    using temp = fs.mkdtempDisposableSync(join(import.meta.dirname, '.test-manifest-'));
    const root = temp.path;
    fs.writeFileSync(join(root, 'main.cpp'), '');
    const validate = name => extension.outputs['fastly-cpp'].inputs({ project: { root, name } });
    const manifest = 'manifest_version = 3\nlanguage = "other"\nname = "service"\n';
    for (const contents of [
        manifest.replace('3', '2'), manifest.replace('other', 'javascript'),
        manifest + 'name = "different"', manifest.replace('name = ', '[local_server]\nname = '),
        manifest.replace('name = ', 'description = """\nname = ') + '"""',
    ]) {
        fs.writeFileSync(join(root, 'fastly.toml'), contents);
        assert.throws(() => validate('service'), /fastly\.toml/);
    }
    for (const name of ['../other', 'bad/name', 'a'.repeat(87)]) assert.throws(() => validate(name), /package name/);
});

test('a Fastly cache miss announces the pinned tool and destination before curl starts', { skip: process.platform === 'win32' }, () => {
    using temp = fs.mkdtempDisposableSync(join(import.meta.dirname, '.test-cache-'));
    const cache = join(temp.path, 'cache');
    fs.writeFileSync(join(temp.path, 'curl'), '#!/bin/sh\necho "curl started" >&2\nexit 1\n', { mode: 0o755 });
    for (const tool of ['fastly', 'wasiSdk']) {
        const file = hostTool(tool).url.split('/').at(-1);
        const script = `import { toolArchive } from './compile.js'; toolArchive('${tool}');`;
        const result = spawnSync(process.execPath, ['--input-type=module', '-e', script], {
            cwd: extension.root, encoding: 'utf8',
            env: { ...process.env, CROSSBIND_FASTLY_CACHE: cache, CROSSBIND_FASTLY_OFFLINE: '', PATH: temp.path },
        });
        assert.equal(result.status, 1);
        const notice = result.stderr.split('curl started')[0];
        assert.match(result.stderr, /curl started/);
        assert.match(notice, /Downloading/);
        assert.ok(notice.includes(join(cache, file)), notice);
    }
});

test('the offline Fastly CLI build fails closed on missing or changed cache archives', { skip: process.platform === 'win32' }, () => {
    using temp = fs.mkdtempDisposableSync(join(import.meta.dirname, '.test-cache-'));
    const root = temp.path;
    const cache = join(root, 'cache');
    const archive = join(cache, hostTool('wasiSdk').url.split('/').at(-1));
    fs.copyFileSync(join(import.meta.dirname, 'fastly.toml'), join(root, 'fastly.toml'));
    fs.copyFileSync(join(import.meta.dirname, 'main.cpp'), join(root, 'main.cpp'));
    fs.copyFileSync(join(import.meta.dirname, 'crossbind.config.mjs'), join(root, 'crossbind.config.mjs'));
    function fails(path, error) {
        const proc = spawnSync(process.execPath, [cli, 'build', '-o', 'fastly-cpp'], {
            cwd: root, encoding: 'utf8', timeout: 30000,
            env: { ...process.env, CROSSBIND_FASTLY_CACHE: path, CROSSBIND_FASTLY_OFFLINE: '1' },
        });
        assert.equal(proc.status, 1, proc.error?.message ?? proc.stderr);
        assert.match(proc.stderr, error);
        assert.doesNotMatch(proc.stderr, /Downloading/);
        assert.equal(fs.existsSync(join(root, 'dist/cpp.tar.gz')), false);
    }
    fails('relative/cache', /absolute path/);
    fs.symlinkSync(root, join(root, 'linked-cache'), 'dir');
    fails(join(root, 'linked-cache'), /cache directory without symlinks/);
    assert.equal(fs.existsSync(join(root, process.platform + '-' + process.arch)), false);
    fails(cache, /Missing offline Fastly archive/);
    fs.writeFileSync(archive, 'truncated');
    fails(cache, /Invalid sha256/);
    fs.unlinkSync(archive);
    fs.symlinkSync(join(root, 'main.cpp'), archive);
    fails(cache, /regular archive/);
});

test('selects a pinned CLI and Viceroy for each supported host CPU', () => {
    for (const name of ['fastly', 'viceroy']) {
        const hashes = new Set();
        for (const platform of ['darwin', 'linux']) {
            for (const [arch, cpu] of [['arm64', 'arm64'], ['x64', 'amd64']]) {
                const pin = hostTool(name, platform, arch);
                assert.ok(pin.url.endsWith('_' + platform + '-' + cpu + '.tar.gz'));
                assert.match(pin.sha256, /^[a-f0-9]{64}$/);
                assert.equal(pin.license, 'Apache-2.0');
                hashes.add(pin.sha256);
            }
        }
        assert.equal(hashes.size, 4);
        assert.throws(() => hostTool(name, 'linux', 's390x'), /No pinned/);
        assert.throws(() => hostTool(name, 'win32', 'x64'), /No pinned/);
    }
});

test('the same WASI SDK supplies C++ and LLD on macOS and Linux', () => {
    const hashes = new Set();
    for (const platform of ['darwin', 'linux']) {
        for (const [arch, cpu] of [['arm64', 'arm64'], ['x64', 'x86_64']]) {
            const pin = hostTool('wasiSdk', platform, arch);
            const os = platform === 'darwin' ? 'macos' : 'linux';
            assert.ok(pin.url.endsWith('/wasi-sdk-35/wasi-sdk-35.0-' + cpu + '-' + os + '.tar.gz'));
            assert.match(pin.sha256, /^[a-f0-9]{64}$/);
            hashes.add(pin.sha256);
        }
    }
    assert.equal(hashes.size, 4);
    assert.throws(() => hostTool('wasiSdk', 'linux', 's390x'), /No pinned/);
    assert.deepEqual(extension.platform.toolchain().buildEnv, { CC: 'clang', CXX: 'clang++', LD: 'wasm-ld' });
});

test('Linux builds use the CLI Rollup version and the lockfile integrity for each CPU', () => {
    const lock = fs.readFileSync(join(import.meta.dirname, '../../pnpm-lock.yaml'), 'utf8');
    const pins = ['arm64', 'x64'].map(arch => rollup(arch, lock));
    assert.notEqual(pins[0].sha512, pins[1].sha512);
    for (const pin of pins) {
        assert.ok(lock.includes('integrity: sha512-' + pin.sha512));
        assert.equal(Buffer.from(pin.sha512, 'base64').length, 64);
    }
    assert.throws(() => rollup('arm64', ''), /Missing pinned/);
    assert.throws(() => rollup('../x64', lock), /x64 or arm64/);
    assert.throws(() => verifiedArchive(pins[0], '../../rollup.tgz'), /Unsafe archive/);
});

test('the Rust wrapper stabilizes only guest crate metadata and preserves argument boundaries', { skip: process.platform === 'win32' }, () => {
    const invoke = (args, version = '1.0.0') => JSON.parse(execFileSync('sh', [
        join(extension.root, 'rustc.sh'), process.execPath, '-e', 'console.log(JSON.stringify(process.argv.slice(1)))',
        '--', ...args,
    ], { encoding: 'utf8', env: { ...process.env, CARGO_PKG_NAME: 'probe', CARGO_PKG_VERSION: version } }));
    const host = ['--crate-name', 'probe', '-C', 'metadata=abc', '--out-dir', 'dir with spaces', '-C', 'extra-filename=-abc'];
    assert.deepEqual(invoke(host), host);
    const args = [...host, '--target', 'wasm32-wasip1', '--cfg', 'feature="json"'];
    const stable = invoke(args);
    assert.deepEqual(stable.with(3, host[3]), args);
    assert.deepEqual(invoke(args.with(3, 'metadata=def')), stable);
    assert.notEqual(invoke(args, '1.0.1')[3], stable[3]);
    assert.notEqual(invoke(args.with(-1, 'feature="other"'))[3], stable[3]);
});

test('the CLI rejects preview 3 and missing Rust sources before SDK setup', t => {
    const root = fs.mkdtempSync(join(import.meta.dirname, '.test-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    fs.copyFileSync(join(import.meta.dirname, 'fastly.toml'), join(root, 'fastly.toml'));
    fs.writeFileSync(join(root, 'crossbind.config.mjs'), 'export { default } from ' + JSON.stringify(new URL('./crossbind.config.mjs', import.meta.url).href));
    for (const [args, error] of [
        [['-p', 'wasi', '-o', 'fastly-cpp'], /fastly-cpp.*nothing to do/],
        [['-p', 'fastly', '-o', 'fastly-rust'], /regular file.*main\.rs/],
    ]) {
        const result = spawnSync(process.execPath, [cli, 'build', ...args], { cwd: root, encoding: 'utf8', timeout: 30000 });
        assert.equal(result.status, 1, result.error?.message ?? result.stderr);
        assert.match(result.stderr, error);
    }
    assert.equal(fs.existsSync(join(root, 'dist', 'rust.tar.gz')), false);
});
