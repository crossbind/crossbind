import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { packageExamples } from '../../xr/package.mjs';
import { vrAssets } from '../vr-assets.mjs';

const commit = 'a'.repeat(40);

function fixture(t) {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'xr-bundles-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    const output = path.join(root, 'archives');
    fs.writeFileSync(path.join(root, 'fixture.txt'), 'example');
    execFileSync('zip', ['-q', 'build.zip', 'fixture.txt'], { cwd: root });
    function build(job, files, notices) {
        const dir = path.join(root, `xr-${job}`);
        fs.mkdirSync(path.join(dir, 'notices'), { recursive: true });
        for (const name of files) fs.copyFileSync(path.join(root, 'build.zip'), path.join(dir, name));
        for (const name of notices) fs.writeFileSync(path.join(dir, 'notices', name), 'notice');
    }
    build('android', ['Signal-Lights-Android-arm64.apk', 'Signal-Lights-Hands-Android-arm64.apk', 'debug.keystore'], ['Android.md']);
    build('windows', ['Signal-Lights-Windows-x64.zip'], ['Windows.md']);
    build('web', ['Ripple-WebXR.zip'], ['Three.js.txt', 'React.txt', 'ReactDOM.txt']);
    build(
        'pulse',
        [
            ...['Android', 'Quest', 'Pico'].map((device) => `Pulse-Godot-${device}-arm64.apk`),
            ...['Linux', 'Windows'].map((target) => `Pulse-Godot-${target}-x64.zip`),
        ],
        [
            'Godot.txt',
            'Godot-Third-Party.txt',
            'Godot-OpenXR-Vendors.txt',
            'godot-cpp.md',
            'Khronos.txt',
            'Meta-Loader.txt',
            'Meta-SDK.txt',
            'Pico.txt',
        ],
    );
    return { root, output };
}

test('VR downloads contain the two headset builds or all nine builds with verifiable notices and checklists', async (t) => {
    const { root, output } = fixture(t);
    await packageExamples(root, output, commit);
    const assets = await vrAssets(output, commit);
    assert.deepEqual(
        assets.map(({ name }) => name),
        ['Crossbind-Quest-Pico-Test.zip', 'Crossbind-VR.zip'],
    );
    for (const [index, { file, digest }] of assets.entries()) {
        assert.equal(digest, 'sha256:' + createHash('sha256').update(fs.readFileSync(file)).digest('hex'));
        const dir = path.join(root, `unpacked-${index}`);
        execFileSync('unzip', ['-q', file, '-d', dir]);
        const entries = fs.readdirSync(dir, { recursive: true }).filter((name) => !['SHA256SUMS', 'notices'].includes(name));
        assert.equal(entries.filter((name) => /\.(apk|zip)$/.test(name)).length, index ? 9 : 2);
        assert.equal(entries.filter((name) => name.startsWith('notices/')).length, index ? 15 : 4);
        assert.ok(entries.includes('GOZLUK-TESTI.txt') && entries.includes('TESTING.txt'));
        assert.ok(entries.includes('Signal-Lights-Hands-Android-arm64.apk'));
        assert.ok(!entries.includes('debug.keystore'));
        const expected = entries.sort().map(
            (name) =>
                createHash('sha256')
                    .update(fs.readFileSync(path.join(dir, name)))
                    .digest('hex') +
                '  ' +
                name,
        );
        assert.deepEqual(fs.readFileSync(path.join(dir, 'SHA256SUMS'), 'utf8').trim().split('\n'), expected.sort());
    }
    await assert.rejects(vrAssets(output, 'b'.repeat(40)), /does not belong/);
    await assert.rejects(packageExamples(root, output, commit), /Refusing to replace/);
});

test('a missing vendor notice or a corrupt APK blocks packaging', async (t) => {
    const { root, output } = fixture(t);
    fs.unlinkSync(path.join(root, 'xr-pulse/notices/Pico.txt'));
    await assert.rejects(packageExamples(root, output, commit), /Pico.txt/);
    fs.writeFileSync(path.join(root, 'xr-android/Signal-Lights-Android-arm64.apk'), 'invalid');
    await assert.rejects(packageExamples(root, output, commit), /unzip/);
});
