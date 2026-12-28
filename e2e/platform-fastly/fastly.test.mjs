import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { cli } from './build.mjs';
import config from './crossbind.config.mjs';
import { rollup } from './linux/run.mjs';
import { checkHandler, hostTool, verifiedArchive } from './provider/compile.mjs';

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
        join(import.meta.dirname, 'provider/rustc.sh'), process.execPath, '-e', 'console.log(JSON.stringify(process.argv.slice(1)))',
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
