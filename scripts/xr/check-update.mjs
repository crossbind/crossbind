// Offline only: verify candidate and earlier APKs with the installed Android SDK.
// An emulator installation requires a second opt-in and two debug-signed Lab test APKs.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { parseArgs } from 'node:util';
import { TEST_ID } from '../../app/e2e/test-build.mjs';
import prohibited from '../../extensions/quest/permissions.js';

const run = (program, ...args) => execFileSync(program, args, {
    encoding: 'utf8', timeout: 60000, maxBuffer: 4 * 1024 * 1024,
}).trim();
const sdk = process.env.ANDROID_HOME || process.env.ANDROID_SDK_ROOT;

function tools() {
    assert.ok(sdk, 'Set ANDROID_HOME to the Android SDK.');
    const root = join(sdk, 'build-tools');
    for (const version of readdirSync(root).sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))) {
        const aapt = join(root, version, 'aapt2'), signer = join(root, version, 'apksigner');
        if (existsSync(aapt) && existsSync(signer)) return { aapt, signer };
    }
    throw new Error('Install Android SDK build-tools with aapt2 and apksigner.');
}

export function metadata(badging, signatures) {
    const info = /^package: name='([^']+)' versionCode='(\d+)' versionName='([^']+)'/m.exec(badging);
    assert.ok(info, 'Missing package, versionCode or versionName.');
    // SDK 37 labels certificates by signature scheme. A signer can appear for several schemes.
    const certs = new Set([...signatures.matchAll(/^(?:Signer #\d+|V[\d.]+ Signer:) certificate SHA-256 digest: ([a-f0-9]{64})\s*$/gim)]
        .map(match => match[1].toLowerCase()));
    assert.equal(certs.size, 1, 'Expected exactly one verified signer.');
    const dn = /^(?:Signer #1|V[\d.]+ Signer:) certificate DN: (.+)$/m.exec(signatures);
    assert.ok(dn, 'Missing signer identity.');
    return {
        id: info[1], code: Number(info[2]), version: info[3],
        signer: [...certs][0], debugKey: /CN\s*=\s*Android Debug\b/i.test(dn[1]),
        debuggable: /^application-debuggable\b/m.test(badging),
        abis: [...(/^native-code:(.*)$/m.exec(badging)?.[1] ?? '').matchAll(/'([^']+)'/g)].map(match => match[1]),
        permissions: [...badging.matchAll(/^uses-permission(?:-sdk-\d+)?: name='([^']+)'/gm)].map(match => match[1]),
    };
}

export function compareUpdate(before, after, fixture = false) {
    const expected = fixture ? TEST_ID : 'dev.crossbind.lab';
    assert.equal(before.id, expected, 'Unexpected previous package.');
    assert.equal(after.id, expected, 'The candidate must keep the same package.');
    assert.ok(Number.isSafeInteger(before.code) && before.code > 0 && Number.isSafeInteger(after.code)
        && after.code > before.code && after.code <= 2100000000, 'Increase versionCode within the Android build number range.');
    assert.equal(after.signer, before.signer, 'Signing certificate changed.');
    assert.ok([before, after].every(apk => apk.debugKey === fixture), fixture
        ? 'Fixtures must use the Android debug key.' : 'A debug key cannot sign the store update.');
    if (!fixture) assert.equal(after.debuggable, false, 'Do not ship a debuggable APK.');
    assert.ok(after.abis.includes('arm64-v8a'), 'The headset requires arm64-v8a.');
    assert.deepEqual(after.permissions.filter(name => prohibited.includes(name)), [], 'The APK requests prohibited permissions.');
    return {
        package: expected, fixture, signer: after.signer,
        previous: { version: before.version, code: before.code },
        candidate: { version: after.version, code: after.code, abis: after.abis },
        addedPermissions: after.permissions.filter(name => !before.permissions.includes(name)),
    };
}

function inspect(file, { aapt, signer }) {
    const verified = run(signer, 'verify', '--print-certs', file);
    return metadata(run(aapt, 'dump', 'badging', file), verified);
}

export function smokeUpgrade(report, previous, candidate, adb) {
    assert.ok(report.fixture && report.package === TEST_ID, 'Only test fixtures may be installed.');
    assert.equal(adb('emu', 'avd', 'name').split(/\r?\n/)[0], 'crossbind_lab_hybrid');
    const shell = (...args) => adb('shell', ...args);
    assert.equal(shell('getprop', 'ro.kernel.qemu'), '1');
    assert.equal(shell('getprop', 'sys.boot_completed'), '1');
    if (!shell('pm', 'list', 'packages', TEST_ID)) assert.match(adb('install', previous), /Success/);
    const installed = (file, expectedCode) => {
        const base = shell('pm', 'path', TEST_ID);
        assert.match(base, /^package:\/data\/app\/[\w.+=/~-]+\/base\.apk$/);
        const hash = shell('sha256sum', base.slice(8)).split(/\s/)[0];
        assert.equal(hash, createHash('sha256').update(readFileSync(file)).digest('hex'), 'Unexpected installed APK.');
        const state = shell('dumpsys', 'package', TEST_ID);
        assert.equal(Number(/\bversionCode=(\d+)/.exec(state)?.[1]), expectedCode);
        const uid = shell('pm', 'list', 'packages', '-U', TEST_ID);
        assert.ok(uid.startsWith('package:' + TEST_ID + ' uid:'));
        const since = /\bfirstInstallTime=([^\r\n]+)/.exec(state)?.[1];
        assert.ok(since, 'Missing firstInstallTime.');
        // Android exposes the credential-encrypted data directory inode on recent images.
        const inode = /\bceDataInode=(\d+)/.exec(state)?.[1];
        return { uid, since, inode };
    };
    const prior = installed(previous, report.previous.code);
    assert.match(adb('install', '-r', candidate), /Success/);
    assert.deepEqual(installed(candidate, report.candidate.code), prior, 'Package identity or first install time changed.');
}

if (import.meta.main) {
    const { values, positionals } = parseArgs({ options: { fixture: { type: 'boolean' }, upgrade: { type: 'boolean' } }, allowPositionals: true });
    assert.ok(positionals.length === 2 && (!values.upgrade || values.fixture),
        'Usage: node scripts/xr/check-update.mjs [--fixture [--upgrade]] previous.apk candidate.apk');
    const [previous, candidate] = positionals.map(file => resolve(file));
    const toolsForApk = tools();
    const report = compareUpdate(inspect(previous, toolsForApk), inspect(candidate, toolsForApk), values.fixture);
    // Reuse Lab's compiled-manifest check: one 2D launcher, private VR task and optional headset features.
    run(process.execPath, join(import.meta.dirname, '../../app/e2e/hybrid-android.mjs'), '--manifest', candidate);
    const files = run('unzip', '-Z1', candidate).split(/\r?\n/);
    for (const name of ['libcrossbind_app.so', 'libopenxr_loader.so']) {
        assert.ok(files.includes('lib/arm64-v8a/' + name), 'Candidate is missing ' + name);
    }
    if (values.upgrade) {
        const serial = process.env.ANDROID_SERIAL;
        assert.match(serial ?? '', /^emulator-\d+$/, 'Set ANDROID_SERIAL to the dedicated test emulator.');
        smokeUpgrade(report, previous, candidate, (...args) => run(join(sdk, 'platform-tools', 'adb'), '-s', serial, ...args));
    }
    console.log(JSON.stringify({ ...report, upgraded: !!values.upgrade }, null, 2));
}
