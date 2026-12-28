// Requires Xcode. Run explicitly with node --test e2e/platform-apple/check.mjs.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { test } from 'node:test';
import { buildArchive, outputDir, sdkTarget, selectSDKs, verifyMachine } from './probe.mjs';
import './engine-check.mjs';

test('invalid SDK names are rejected before constructing file paths', () => {
    for (const name of ['../watchos', 'constructor', '--help']) {
        assert.throws(() => selectSDKs([name]), /Unknown SDK/);
    }
});

test('an unavailable SDK stops the probe and identifies each requested platform', () => {
    const result = spawnSync(process.execPath, [join(import.meta.dirname, 'probe.mjs'), 'watchos', 'appletvos'], {
        encoding: 'utf8',
        env: { ...process.env, DEVELOPER_DIR: join(outputDir(), 'missing-xcode') },
    });
    assert.equal(result.status, 1);
    assert.match(result.stderr, /watchos-arm64: .*--sdk watchos/);
    assert.match(result.stderr, /appletvos-arm64: .*--sdk appletvos/);
    assert.equal(result.stdout, '');
});

test('watchOS arm64 devices require an SDK and deployment target of at least 26.0', () => {
    assert.throws(() => sdkTarget('watchos', 'arm64', undefined, '11.5'), /watchOS arm64.*26\.0.*11\.5.*DEVELOPER_DIR/);
    const device = buildArchive(outputDir(), 'watchos', 'arm64', '11.5');
    assert.equal(device.triple, 'arm64-apple-watchos26.0');
});

test('watchOS arm64_32 devices and arm64 simulators retain an 11.5 deployment target', () => {
    const out = outputDir();
    assert.equal(buildArchive(out, 'watchos', 'arm64_32', '11.5').triple, 'arm64_32-apple-watchos11.5');
    assert.equal(buildArchive(out, 'watchsimulator', 'arm64', '11.5').triple, 'arm64-apple-watchos11.5-simulator');
});

test('a watchOS device archive cannot substitute for the wrong platform or ABI', () => {
    const device = buildArchive(outputDir(), 'watchos', 'arm64');
    for (const platform of ['WATCHOSSIMULATOR', 'TVOS']) {
        assert.throws(() => verifyMachine(device.archive, { arch: 'arm64', platform }, 2), /Wrong platform/);
    }
    assert.throws(() => verifyMachine(device.archive, { ...device, arch: 'arm64_32' }, 2), /Wrong architecture/);
    assert.throws(() => verifyMachine(device.archive, { ...device, version: '1.0' }, 2), /Wrong deployment/);
    assert.throws(() => verifyMachine(device.archive, device, 1), /Wrong platform/);
});
