import assert from 'node:assert/strict';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { buildArchive, outputDir, run, rustTarget, sdkTarget, verifyMachine } from '../swiftui/archive.js';

test('Clang and Rust select distinct device and simulator targets even with the same CPU', () => {
    for (const [device, simulator, os, rustOS] of [
        ['watchos', 'watchsimulator', 'watchos', 'watchos'],
        ['appletvos', 'appletvsimulator', 'tvos', 'tvos'],
        ['xros', 'xrsimulator', 'xros', 'visionos'],
    ]) {
        const hardware = sdkTarget(device, 'arm64', undefined, '27.3');
        const simulated = sdkTarget(simulator, 'arm64', undefined, '27.3');
        assert.equal(hardware.triple, 'arm64-apple-' + os + '27.3');
        assert.equal(simulated.triple, hardware.triple + '-simulator');
        assert.equal(hardware.platform, rustOS.toUpperCase());
        assert.equal(simulated.platform, hardware.platform + 'SIMULATOR');
        assert.equal(rustTarget(hardware), 'aarch64-apple-' + rustOS);
        assert.equal(rustTarget(simulated), rustTarget(hardware) + '-sim');
    }
});

test('only the arm64 watchOS device needs an SDK and deployment target of 26.0 or newer', () => {
    assert.throws(() => sdkTarget('watchos', 'arm64', '11.5', '11.5'), /watchOS arm64 needs SDK 26/);
    assert.equal(sdkTarget('watchos', 'arm64', '11.5', '27.3').version, '26.0');
    assert.equal(sdkTarget('watchos', 'arm64_32', '11.5', '27.3').version, '11.5');
    assert.equal(sdkTarget('watchsimulator', 'arm64', '11.5', '27.3').version, '11.5');
});

test('invalid SDK, architecture and version inputs fail before compiling', () => {
    for (const sdk of ['../watchos', 'constructor', 'watchOS']) {
        assert.throws(() => sdkTarget(sdk, 'arm64'), /Unknown SDK/);
        assert.throws(() => rustTarget({ sdk, arch: 'arm64' }), /Unknown SDK/);
    }
    for (const arch of ['arm64_32', '../arm64', 'x64']) {
        assert.throws(() => sdkTarget('watchsimulator', arch), /Unsupported architecture/);
        assert.throws(() => rustTarget({ sdk: 'watchsimulator', arch }), /Unsupported architecture/);
    }
    for (const bad of ['26.0-simulator', '26.x', '26.0\n', 26]) {
        assert.throws(() => sdkTarget('xros', 'arm64', bad, '27.3'), /version/);
    }
});

test('a C++ archive uses the supplied headers and symbols without a Rust crate', { skip: process.platform !== 'darwin' }, t => {
    const work = outputDir(import.meta.dirname);
    t.after(() => rmSync(work, { recursive: true, force: true }));
    const cpp = join(work, 'score.cpp');
    const header = join(work, 'C API', 'score.h');
    const extra = join(work, 'config', 'points.h');
    mkdirSync(join(work, 'C API'));
    mkdirSync(join(work, 'config'));
    writeFileSync(header, 'extern "C" int score();\n');
    writeFileSync(extra, 'constexpr int points = 42;\n');
    writeFileSync(cpp, '#include "score.h"\n#include "points.h"\nint score() { return points; }\n');
    const target = buildArchive(work, 'watchsimulator', 'arm64', '11.5', { cpp, header, headers: [extra] });
    assert.match(run('nm', '-gU', target.archive), /\bT _score$/m);
    assert.equal(existsSync(join(work, '.cargo-build')), false);
    assert.throws(() => verifyMachine(target.archive, { ...target, platform: 'WATCHOS' }), /Wrong platform/);
});
