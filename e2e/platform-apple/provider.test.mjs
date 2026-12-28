import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { outputDir, rustTarget, rustVendor } from './probe.mjs';
import config from './project/crossbind.config.mjs';
import swiftUI from './provider.mjs';

const descriptor = name => config.extensions.find(item => item.name === name);
const output = descriptor('swiftui').outputs.swiftui;
const cwd = join(import.meta.dirname, 'project');

function cli(args, env = {}) {
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const file = fileURLToPath(new URL(JSON.parse(readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    return spawnSync(process.execPath, [file, ...args], {
        cwd, encoding: 'utf8', timeout: 20000,
        env: { ...process.env, CROSSBIND_RUNNER: 'local', DEVELOPER_DIR: join(cwd, 'missing-xcode'), ...env },
    });
}

test('Rust target checks keep device and simulator ABIs distinct and reject incomplete rust-src', () => {
    for (const [sdk, target] of [['xros', 'visionos'], ['appletvos', 'tvos'], ['watchos', 'watchos']]) {
        const simulator = descriptor(target).platform.machines.simulator.sdk;
        assert.equal(rustTarget({ sdk, arch: 'arm64' }), 'aarch64-apple-' + target);
        assert.equal(rustTarget({ sdk: simulator, arch: 'arm64' }), 'aarch64-apple-' + target + '-sim');
    }
    assert.equal(rustTarget({ sdk: 'watchos', arch: 'arm64_32' }), 'arm64_32-apple-watchos');
    assert.throws(() => rustVendor(cwd), /rustup component add rust-src --toolchain/);
});

test('doctor reports every unavailable SDK and the configured Rust toolchain before a build',
    { skip: process.platform !== 'darwin' }, () => {
        const result = cli(['doctor'], { CROSSBIND_APPLE_RUST_TOOLCHAIN: 'missing-apple-nightly', RUSTUP_AUTO_INSTALL: '0' });
        assert.equal(result.status, 1, result.stderr);
        for (const platform of config.platforms) {
            for (const { sdk } of Object.values(descriptor(platform).platform.machines)) {
                assert.ok(result.stdout.includes(platform + ': Cannot run xcrun --sdk ' + sdk + ' '), result.stdout);
            }
        }
        assert.match(result.stdout, /DEVELOPER_DIR/);
        assert.match(result.stdout, /rustup run missing-apple-nightly rustc/);
    });

test('the SwiftUI output selects only the matching release SDK for each Apple platform', () => {
    const expected = {
        watchos: ['watchos', 'watchsimulator'],
        tvos: ['appletvos', 'appletvsimulator'],
        visionos: ['xros', 'xrsimulator'],
    };
    assert.deepEqual(config.platforms, Object.keys(expected));
    assert.deepEqual(config.arch, ['device', 'simulator']);
    for (const platform of config.platforms) {
        const { host, machines } = descriptor(platform).platform;
        assert.equal(host, 'macos');
        assert.deepEqual(config.arch.map(arch => machines[arch].sdk), expected[platform]);
        for (const [arch, machine] of Object.entries(machines)) {
            const target = { platform, arch, machine, buildType: 'release', threading: 'st' };
            assert.equal(output.runsOn(target), true);
            for (const invalid of [
                { arch: arch === 'device' ? 'simulator' : 'device' }, { arch: 'x64' }, { platform: 'ios' },
                { machine: { ...machine, cpu: 'arm64_32' } }, { threading: 'mt' }, { buildType: 'debug' },
            ]) assert.equal(output.runsOn({ ...target, ...invalid }), false);
        }
    }
});

test('missing configured sources stop the build before a local tool or cached bundle can run', () => {
    for (const sources of [
        { cpp: 'absent.cpp' }, { headers: ['missing.hpp'] }, { rust: 'absent-rust' },
    ]) {
        const extension = swiftUI(import.meta.dirname, { cpp: 'probe.cpp', rust: 'rust', ...sources }).at(-1);
        assert.throws(() => extension.outputs.swiftui.inputs({}), /Missing or unsafe SwiftUI input/);
    }
});

test('the CLI cache tracks both native implementations and the selected JS bridge',
    { skip: process.platform !== 'darwin' }, () => {
        const work = outputDir();
        const stamp = join(work, 'tools.json');
        const inputs = (platform, compiler) => output.inputs({
            platform, work, machine: descriptor(platform).platform.machines.device, run: () => compiler,
        });
        const watch = inputs('watchos', 'first');
        for (const dependency of ['probe.cpp', 'probe.h', 'rust/probe.rs', 'rust/Cargo.toml', 'rust/Cargo.lock', 'Engine.swift', 'engine.c']) {
            assert.ok(watch.includes(join(import.meta.dirname, dependency)));
        }
        assert.ok(watch.includes(stamp));
        const first = readFileSync(stamp, 'utf8');
        inputs('watchos', 'next');
        assert.notEqual(readFileSync(stamp, 'utf8'), first);
        const page = inputs('visionos', 'next');
        assert.ok(page.includes(join(import.meta.dirname, 'web')));
        assert.ok(!page.includes(join(import.meta.dirname, 'engine.c')));
    });

test('CLI refuses a missing visionOS SDK without replacing the last simulator archive',
    { skip: process.platform !== 'darwin' }, () => {
        const archive = join(cwd, 'dist/visionos/simulator/libxrsimulator-arm64.a');
        const read = () => existsSync(archive) ? readFileSync(archive) : null;
        const before = read();
        const build = arch => cli(['build', '-o', 'swiftui', '-p', 'visionos', '-a', arch]);
        const wrong = build('x64');
        assert.equal(wrong.status, 1);
        assert.match(wrong.stderr, /nothing to do|arch/);
        const missing = build('simulator');
        assert.equal(missing.status, 1);
        assert.match(missing.stderr, /xrsimulator|missing-xcode/);
        assert.deepEqual(read(), before);
    });
