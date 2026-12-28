import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { chmodSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import test from 'node:test';
import { packageAssets, sdkTools } from './tools.mjs';

test('check mode reports an incomplete SDK and rejects unknown targets without starting Gradle', () => {
    const check = (...args) => spawnSync(process.execPath, ['run.mjs', '--check', ...args], {
        cwd: import.meta.dirname, encoding: 'utf8', env: { ...process.env, ANDROID_HOME: '', ANDROID_SDK_ROOT: '' },
    });
    for (const target of ['tv', 'wear']) {
        const missing = check(target);
        assert.equal(missing.status, 1);
        assert.match(missing.stderr, /Set ANDROID_HOME/);
    }
    for (const args of [['phone'], ['tv', 'wear']]) assert.match(check(...args).stderr, /Choose tv or wear/);
});

test('SDK checks require only the selected platform’s ABI wrappers and shared libraries', t => {
    const sdk = mkdtempSync(join(import.meta.dirname, 'tools-'));
    t.after(() => rmSync(sdk, { recursive: true, force: true }));
    const bin = join(sdk, 'ndk/30.0.16248370/toolchains/llvm/prebuilt', process.platform + '-x86_64/bin');
    const provide = file => {
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, '', { mode: 0o755 });
    };
    provide(join(sdk, 'platforms/android-36/android.jar'));
    for (const tool of ['aapt2', 'apksigner', 'zipalign']) provide(join(sdk, 'build-tools/37.0.0', tool));
    for (const tool of ['llvm-readelf', 'armv7a-linux-androideabi31-clang++', 'aarch64-linux-android31-clang++']) provide(join(bin, tool));
    assert.deepEqual(Object.keys(sdkTools('tv', sdk).compilers), ['armeabi-v7a', 'arm64-v8a']);
    assert.throws(() => sdkTools('wear', sdk), /llvm-strip/);
    provide(join(bin, 'llvm-strip'));
    for (const cpu of ['aarch64', 'x86_64']) provide(join(bin, cpu + '-linux-android33-clang++'));
    assert.throws(() => sdkTools('wear', sdk), /libc\+\+_shared\.so/);
    for (const cpu of ['aarch64', 'x86_64']) provide(join(bin, '../sysroot/usr/lib', cpu + '-linux-android/libc++_shared.so'));
    assert.deepEqual(Object.keys(sdkTools('wear', sdk).compilers), ['arm64-v8a', 'x86_64']);
    if (process.platform !== 'win32') {
        chmodSync(join(bin, 'armv7a-linux-androideabi31-clang++'), 0o644);
        assert.throws(() => sdkTools('tv', sdk), /armv7a-linux-androideabi31-clang/);
    }
});

test('APK and AAB checks reject missing, duplicate and leftover assets from another target', () => {
    for (const prefix of ['', 'base/']) {
        for (const [target, files] of [
            ['tv', ['index.html', 'tv.js', 'bridge.js']],
            ['wear', ['fbjni-LICENSE.txt', 'jsi-LICENSE.txt', 'libcxx-LICENSE.txt']],
        ]) {
            const entries = files.map(name => prefix + 'assets/' + name);
            const check = names => packageAssets(target, names, prefix);
            assert.deepEqual(check([...entries, prefix + 'classes.dex']), files);
            assert.throws(() => check(entries.slice(1)), /Unexpected/);
            assert.throws(() => check([...entries, entries[0]]), /Unexpected/);
            assert.throws(() => check([...entries, prefix + 'assets/native.js']), /Unexpected/);
        }
    }
});
