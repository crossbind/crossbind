// node e2e/platform-android/runtime/run.mjs <tv|wear> <APK from ../run.mjs>
// Set ANDROID_SERIAL to crossbind_runtime, crossbind_runtime_<target> or crossbind_runtime_16k.
// Use a round Wear OS profile for crossbind_runtime_wear. Test activities stay off screen.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, realpathSync, writeFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { verifyProfile } from './profile.mjs';

const [target, file] = process.argv.slice(2);
const { ANDROID_SERIAL: serial, ANDROID_HOME, ANDROID_SDK_ROOT } = process.env;
if (!['tv', 'wear'].includes(target) || !file) throw new Error('Pass tv or wear and its debug APK.');
if (!/^emulator-\d+$/.test(serial)) throw new Error('Select the isolated emulator with ANDROID_SERIAL.');
const root = join(import.meta.dirname, '..');
const apk = realpathSync(file);
assert.ok(apk.startsWith(join(root, 'dist', target + '-')) && apk.endsWith(sep + 'app-debug.apk'));
const sdk = ANDROID_HOME || ANDROID_SDK_ROOT;
if (!sdk) throw new Error('Set ANDROID_HOME to the Android SDK.');
const tools = join(sdk, 'build-tools/37.0.0');
const platform = join(sdk, 'platforms/android-36/android.jar');
const out = join(root, '../../.chatgpt/validation/android-runtime');
mkdirSync(out, { recursive: true });
const cwd = mkdtempSync(join(out, target + '-'));
const run = (cmd, ...args) => execFileSync(cmd, args, { cwd, encoding: 'utf8', timeout: 120000 }).trim();
const adb = (...args) => run(join(sdk, 'platform-tools/adb'), '-s', serial, ...args);
const subject = 'dev.crossbind.' + target;
const test = subject + '.check';
const runner = 'dev.crossbind.check.NativeCheck';
const tool = (name, ...args) => run(join(tools, name), ...args);
const profile = {
    name: adb('shell', 'getprop', 'ro.boot.qemu.avd_name'),
    api: adb('shell', 'getprop', 'ro.build.version.sdk'),
    abis: adb('shell', 'getprop', 'ro.product.cpu.abilist'),
    pages: adb('shell', 'getconf', 'PAGE_SIZE'),
    features: adb('shell', 'pm', 'list', 'features'),
};
assert.equal(adb('shell', 'getprop', 'sys.boot_completed'), '1');
const abi = verifyProfile(target, tool('aapt2', 'dump', 'badging', apk), profile);
console.log(`${profile.name} API ${profile.api} ${abi} ${profile.pages}-byte pages`);

// Compile a separate, test-only APK without copying the app's Java or native code.
writeFileSync(join(cwd, 'AndroidManifest.xml'), `<manifest xmlns:android="http://schemas.android.com/apk/res/android" package="${test}">
    <application android:testOnly="true" />
    <instrumentation android:name="${runner}" android:targetPackage="${subject}" />
</manifest>`);
const classes = ['Headless', 'NativeCheck'];
run('javac', '--release', '17', '-classpath', platform, '-d', cwd, ...classes.map(name => join(import.meta.dirname, name + '.java')));
tool('d8', '--min-api', '31', '--lib', platform, '--output', cwd, ...classes.map(name => 'dev/crossbind/check/' + name + '.class'));
tool('aapt2', 'link', '-I', platform, '--manifest', 'AndroidManifest.xml', '--min-sdk-version', '31',
    '--target-sdk-version', '36', '-o', 'check.apk');
run('zip', '-q', 'check.apk', 'classes.dex');
tool('zipalign', '4', 'check.apk', 'aligned.apk');
tool('apksigner', 'sign', '--ks', join(root, '.gradle/android/debug.keystore'), '--ks-pass', 'pass:android',
    '--out', 'signed.apk', 'aligned.apk');
const signer = path => tool('apksigner', 'verify', '--print-certs', path).match(/certificate SHA-256 digest: (\w+)/)[1];
assert.equal(signer(apk), signer('signed.apk'), 'Expected the local fixture debug certificate');
assert.match(adb('install', '-r', apk), /Success/);
assert.equal(adb('shell', 'dumpsys', 'package', subject).match(/primaryCpuAbi=(\S+)/)?.[1], abi);
assert.match(adb('install', '-t', '-r', join(cwd, 'signed.apk')), /Success/);
const pids = new Set();
for (let cycle = 0; cycle < 2; cycle++) {
    const result = adb('shell', 'am', 'instrument', '-w', test + '/' + runner);
    console.log(result);
    assert.ok(result.includes('native=PASS ' + subject) && result.includes('INSTRUMENTATION_CODE: -1'), result);
    assert.ok(result.includes('pages=' + profile.pages), result);
    if (profile.name === 'crossbind_runtime_wear') assert.ok(result.includes('round=true'), result);
    const pid = result.match(/pid=(\d+)/)?.[1];
    assert.ok(pid && !pids.has(pid), 'Expected native libraries to reload in a new process');
    pids.add(pid);
}
