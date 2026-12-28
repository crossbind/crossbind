import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import androidTV from '@crossbind/extension-android-tv';

const options = { id: 'org.example.cinema', cpp: ['native/screen.cpp'] };

test('Android TV can be discovered before a project supplies options', () => {
    const extension = androidTV();
    assert.equal(extension.name, 'android-tv');
    assert.deepEqual(extension.doctor({ config: { output: 'wear-os' } }), []);
    assert.match(extension.doctor({ config: { output: 'android-tv' } })[0].fail, /id and cpp/);
    assert.throws(() => extension.outputs['android-tv'].inputs({}), /id and cpp/);
    assert.throws(() => androidTV({}), /application id/);
});

test('Android TV discovery needs no SDK, host addon or Java runtime', async () => {
    const extension = androidTV(options);
    assert.equal(extension.root, dirname(import.meta.dirname));
    assert.equal(extension.contract, 13);
    assert.equal(extension.name, 'android-tv');
    assert.deepEqual(Object.keys(extension.outputs), ['android-tv']);
    assert.equal(extension.options.main, 'app/src/main');
    assert.equal(extension.options.library, 'screen');
    assert.deepEqual(await extension.doctor({ config: { platforms: ['android'], output: 'wear-os' } }), []);
    const code = `import androidTV from '@crossbind/extension-android-tv'; androidTV(${JSON.stringify(options)});`;
    execFileSync(process.execPath, ['--no-addons', '--input-type=module', '-e', code], {
        cwd: import.meta.dirname, env: { PATH: '' },
    });
});

test('the CLI rejects an x64-only Android TV build before running Gradle', t => {
    const cwd = fs.mkdtempSync(join(import.meta.dirname, '.test-'));
    t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
    fs.writeFileSync(join(cwd, 'package.json'), JSON.stringify({
        name: 'cinema', version: '1.0.0', private: true, dependencies: { '@crossbind/extension-android-tv': '*' },
    }));
    fs.writeFileSync(join(cwd, 'crossbind.config.mjs'), `import androidTV from '@crossbind/extension-android-tv';
        export default {
            platforms: ['android'], output: 'android-tv',
            extensions: [androidTV(${JSON.stringify(options)})],
        };`);
    const pkg = new URL(import.meta.resolve('crossbind/package.json'));
    const cli = fileURLToPath(new URL(JSON.parse(fs.readFileSync(pkg, 'utf8')).bin.crossbind, pkg));
    const result = spawnSync(process.execPath, [cli, 'build', '-a', 'x64'], {
        cwd, encoding: 'utf8', timeout: 20000,
        env: { ...process.env, CROSSBIND_RUNNER: 'local', ANDROID_HOME: '', ANDROID_SDK_ROOT: '' },
    });
    assert.equal(result.status, 1, result.stderr);
    assert.match(result.stderr, /'x64' on the command line has nothing to do/);
    assert.equal(fs.existsSync(join(cwd, 'dist')), false);
});
