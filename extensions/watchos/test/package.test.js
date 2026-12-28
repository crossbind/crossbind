import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import test from 'node:test';
import watchos from '@crossbind/extension-watchos';

test('watchOS exposes two ARM64 targets without loading a host binary', () => {
    const script = `import watchos, { swiftui } from '@crossbind/extension-watchos';
        if (watchos().name !== 'watchos' || typeof swiftui !== 'function') process.exit(1);`;
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', script], {
        cwd: import.meta.dirname, env: { ...process.env, PATH: '' },
    });
    const { platform: { machines }, root } = watchos();
    assert.equal(root, join(import.meta.dirname, '..'));
    assert.deepEqual(Object.keys(machines), ['device', 'simulator']);
    assert.equal(machines.device.sdk, 'watchos');
    assert.equal(machines.simulator.sdk, 'watchsimulator');
    assert.equal(machines.device.cpu, 'aarch64');
    assert.equal(machines.simulator.cpu, 'aarch64');
});

test('doctor skips unrelated platforms and rejects an unsupported watch architecture', () => {
    const { doctor } = watchos();
    assert.deepEqual(doctor({ platforms: ['tvos'] }), []);
    assert.deepEqual(doctor({ config: { platforms: 'visionos' } }), []);
    assert.match(doctor({ config: { platforms: ['watchos'], arch: ['arm64_32'] } })[0].fail, /device or simulator/);
});
