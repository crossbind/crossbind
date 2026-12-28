import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import test from 'node:test';
import tvos from '@crossbind/extension-tvos';

test('tvOS discovery needs no native addons or Xcode', () => {
    const script = `import tvos, { swiftui } from '@crossbind/extension-tvos';
        if (tvos().name !== 'tvos' || typeof swiftui !== 'function') process.exit(1);`;
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', script], {
        cwd: import.meta.dirname, env: { ...process.env, PATH: '' },
    });
    const { contract, platform, root } = tvos();
    assert.equal(root, join(import.meta.dirname, '..'));
    assert.equal(contract, 13);
    assert.equal(platform.host, 'macos');
    assert.deepEqual(platform.threading, ['st']);
    assert.equal(platform.machines.device.sdk, 'appletvos');
    assert.equal(platform.machines.simulator.sdk, 'appletvsimulator');
});

test('the platform cannot build a tvOS device with a simulator or a different Apple SDK', () => {
    const { machines, toolchain } = tvos().platform;
    assert.throws(() => toolchain({ arch: 'device', machine: machines.simulator }), /tvos device or simulator/);
    assert.throws(() => toolchain({ machine: { sdk: 'watchos' } }), /tvos device or simulator/);
    assert.throws(() => toolchain({ arch: 'x64', machine: {} }), /tvos device or simulator/);
});
