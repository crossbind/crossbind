import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { compareUpdate, metadata, smokeUpgrade } from './check-update.mjs';

const digest = 'b'.repeat(64);
const packageName = 'dev.crossbind.lab';
const testId = packageName + '.e2e';
function apk(code, fixture = false) {
    const info = "package: name='" + (fixture ? testId : packageName) + "' versionCode='" + code + "' versionName='1.1.0'\n"
        + "uses-permission: name='android.permission.INTERNET'\nnative-code: 'arm64-v8a' 'x86_64'";
    const prefix = code === 1 ? 'Signer #1' : 'V2 Signer:';
    return metadata(info, prefix + ' certificate DN: C=US, CN=' + (fixture ? 'Android Debug' : 'Release') + '\n'
        + prefix + ' certificate SHA-256 digest: ' + digest + '\n');
}

test('accepts both apksigner formats and reports permission deltas without a store call', () => {
    const after = apk(2);
    after.permissions.push('org.khronos.openxr.permission.OPENXR');
    const report = compareUpdate(apk(1), after);
    assert.deepEqual(report.addedPermissions, ['org.khronos.openxr.permission.OPENXR']);
    assert.deepEqual(report.candidate, { version: '1.1.0', code: 2, abis: ['arm64-v8a', 'x86_64'] });
    assert.equal(report.signer, digest);
    assert.throws(() => smokeUpgrade(report), /test fixtures/);
});

test('refuses mismatched package, signer, version, prohibited permissions, debug flags and missing arm64', () => {
    for (const mutation of [
        { id: testId }, { signer: 'f'.repeat(64) }, { code: 1 }, { code: 0 }, { code: 2100000001 },
        { debugKey: true }, { debuggable: true }, { abis: ['x86_64'] }, { permissions: ['android.permission.READ_SMS'] },
    ]) assert.throws(() => compareUpdate(apk(1), { ...apk(2), ...mutation }));
    assert.throws(() => compareUpdate(apk(1), apk(2), true), /package/);
    assert.throws(() => compareUpdate(apk(1, true), apk(2, true)), /package/);
    assert.throws(() => compareUpdate(apk(1, true), { ...apk(2, true), debugKey: false }, true), /debug key/);
    assert.throws(() => metadata("package: name='x' versionCode='1' versionName='1'", ''), /signer/);
    assert.throws(() => metadata('', ''), /Missing package/);
});

test('the dedicated emulator must preserve package identity and data across install -r', () => {
    const report = compareUpdate(apk(1, true), apk(2, true), true);
    const previous = import.meta.filename, candidate = new URL('./check-update.mjs', import.meta.url).pathname;
    const installs = [];
    function simulate(changeInode) {
        let version = 0;
        return (...args) => {
            const line = args.join(' ');
            if (line === 'emu avd name') return 'crossbind_lab_hybrid\nOK';
            if (line.startsWith('shell getprop ')) return '1';
            if (line === 'shell pm list packages ' + testId) return '';
            if (line.startsWith('install ')) {
                installs.push(args);
                ++version;
                return 'Success';
            }
            if (line === 'shell pm path ' + testId) return 'package:/data/app/~~a-b/test-1==/base.apk';
            if (line.startsWith('shell sha256sum')) return createHash('sha256').update(readFileSync(version === 1 ? previous : candidate)).digest('hex');
            if (line === 'shell pm list packages -U ' + testId) return 'package:' + testId + ' uid:123';
            if (line.startsWith('shell dumpsys')) return 'versionCode=' + version + '\nfirstInstallTime=2026-10-10\nceDataInode=' + (changeInode ? version : 3);
            throw new Error('Unexpected ADB command ' + line);
        };
    }
    smokeUpgrade(report, previous, candidate, simulate(false));
    assert.deepEqual(installs, [['install', previous], ['install', '-r', candidate]]);
    assert.throws(() => smokeUpgrade(report, previous, candidate, simulate(true)), /identity/);
    assert.throws(() => smokeUpgrade(report, previous, candidate, () => 'personal-device'));
});
