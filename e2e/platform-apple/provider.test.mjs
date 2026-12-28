import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { outputDir } from './probe.mjs';
import config from './project/crossbind.config.mjs';
import swiftUI from './provider.mjs';

const descriptor = name => config.extensions.find(item => item.name === name);
const output = descriptor('swiftui').outputs.swiftui;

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
        assert.throws(() => extension.outputs.swiftui.inputs({}), /Missing SwiftUI input/);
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
        for (const dependency of ['probe.cpp', 'probe.h', 'rust', 'Engine.swift', 'engine.c']) {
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
        const cwd = join(import.meta.dirname, 'project');
        const pkg = new URL(import.meta.resolve('crossbind/package.json'));
        const cli = fileURLToPath(new URL(JSON.parse(readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
        const archive = join(cwd, 'dist/visionos/simulator/libxrsimulator-arm64.a');
        const read = () => existsSync(archive) ? readFileSync(archive) : null;
        const before = read();
        const build = arch => spawnSync(process.execPath, [cli, 'build', '-o', 'swiftui', '-p', 'visionos', '-a', arch], {
            cwd, encoding: 'utf8', timeout: 20000, env: { ...process.env, DEVELOPER_DIR: join(cwd, 'missing-xcode') },
        });
        const wrong = build('x64');
        assert.equal(wrong.status, 1);
        assert.match(wrong.stderr, /nothing to do|arch/);
        const missing = build('simulator');
        assert.equal(missing.status, 1);
        assert.match(missing.stderr, /xrsimulator|missing-xcode/);
        assert.deepEqual(read(), before);
    });
