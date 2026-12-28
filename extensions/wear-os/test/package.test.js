import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { dirname } from 'node:path';
import test from 'node:test';
import wearOS from '@crossbind/extension-wear-os';

const options = { id: 'org.example.timer', main: 'watch/src/main', cpp: ['timer.cpp'], library: 'timer' };

test('Wear OS discovery defers required settings until the output is selected', () => {
    const extension = wearOS();
    assert.equal(extension.name, 'wear-os');
    assert.deepEqual(extension.doctor({ config: { output: 'android-tv' } }), []);
    assert.match(extension.doctor({ config: { output: 'wear-os' } })[0].fail, /id and cpp/);
    assert.throws(() => extension.outputs['wear-os'].build({}), /id and cpp/);
    assert.throws(() => wearOS({}), /application id/);
});

test('Wear OS discovery leaves Hermes and the host toolchain unloaded', async () => {
    const extension = wearOS(options);
    assert.equal(extension.root, dirname(import.meta.dirname));
    assert.equal(extension.contract, 13);
    assert.equal(extension.name, 'wear-os');
    assert.deepEqual(Object.keys(extension.outputs), ['wear-os']);
    assert.equal(extension.options.main, options.main);
    assert.equal(extension.options.library, options.library);
    assert.deepEqual(await extension.doctor({ config: { platforms: ['ios'] } }), []);
    const code = `import wearOS from '@crossbind/extension-wear-os'; wearOS(${JSON.stringify(options)});`;
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', code], {
        cwd: import.meta.dirname, env: { PATH: '' },
    });
});

test('a Wear OS library cannot overwrite a bundled Hermes dependency', () => {
    for (const library of ['jsi', 'hermesvm', 'fbjni', 'JSI', 'HermesVM']) {
        assert.throws(() => wearOS({ ...options, library }), /distinct JNI library/);
    }
});

test('one Wear OS target owns the multi-ABI APK and AAB', () => {
    const output = wearOS(options).outputs['wear-os'];
    const target = {
        platform: 'android', arch: 'arm64', buildType: 'release', threading: 'mt',
        machine: { os: 'android', cpu: 'aarch64', archInFiles: 'arm64-v8a' },
    };
    assert.equal(output.runsOn(target), true);
    for (const invalid of [{ platform: 'ios' }, { arch: 'x64' }, { buildType: 'debug' }, { threading: 'st' }]) {
        assert.equal(output.runsOn({ ...target, ...invalid }), false);
    }
});
