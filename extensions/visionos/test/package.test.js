import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { join } from 'node:path';
import test from 'node:test';
import visionos from '@crossbind/extension-visionos';

test('visionOS uses the XROS SDK names while retaining the public platform name', () => {
    const script = `import visionos, { swiftui } from '@crossbind/extension-visionos';
        if (visionos().name !== 'visionos' || typeof swiftui !== 'function') process.exit(1);`;
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', script], {
        cwd: import.meta.dirname, env: { ...process.env, PATH: '' },
    });
    const { platform: { machines }, root } = visionos();
    assert.equal(root, join(import.meta.dirname, '..'));
    const cpu = { cpu: 'aarch64', vendor: 'apple', os: 'visionos' };
    assert.deepEqual(machines.device, { ...cpu, sdk: 'xros' });
    assert.deepEqual(machines.simulator, { ...cpu, sdk: 'xrsimulator', variant: 'simulator' });
});

test('doctor resolves the selected visionOS machine before checking Xcode', t => {
    const { doctor } = visionos();
    const previous = process.env.DEVELOPER_DIR;
    t.after(() => {
        if (previous === undefined) delete process.env.DEVELOPER_DIR;
        else process.env.DEVELOPER_DIR = previous;
    });
    process.env.DEVELOPER_DIR = join(import.meta.dirname, 'no-xcode');
    const config = {
        platforms: 'visionos',
        arch(context) {
            assert.deepEqual(context, { platform: 'visionos', threading: 'st', buildType: 'release', output: 'swiftui' });
            return 'simulator';
        },
    };
    const lines = doctor({ config });
    assert.equal(lines.length, 1);
    assert.match(lines[0].fail, process.platform === 'darwin' ? /xcrun --sdk xrsimulator .*DEVELOPER_DIR/ : /macOS host/);
});
