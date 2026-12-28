import assert from 'node:assert/strict';
import { join, relative, sep } from 'node:path';

// Only instrument an APK from this fixture, signed with its own debug key.
// The direct Gradle run shares a key. Each isolated CLI project has its own.
export function fixtureKey(root, target, apk) {
    assert.ok(['tv', 'wear'].includes(target));
    const [project, ...parts] = relative(join(root, 'dist'), apk).split(sep);
    const output = target === 'tv' ? 'android-tv' : 'wear-os';
    const path = parts.join('/');
    if (new RegExp('^' + target + '-cli-[a-zA-Z0-9]{6}$').test(project)
        && path === 'dist/screen-' + output + '.apk') {
        return join(root, 'dist', project, '.crossbind/build/outputs', output,
            'android-arm64-v8a-mt-release/.gradle/android/debug.keystore');
    }
    assert.ok(new RegExp('^' + target + '-[a-zA-Z0-9]{6}$').test(project)
        && path === 'app/build/outputs/apk/debug/app-debug.apk', 'Expected an APK from the selected Android fixture');
    return join(root, '.gradle/android/debug.keystore');
}

// The generic and 16 KB images exercise native code on both packages. Only count a
// form-factor run when the system image itself declares the corresponding feature.
export function verifyProfile(target, manifest, { name, api, pages, features, abis }) {
    assert.ok(['tv', 'wear'].includes(target));
    assert.ok(['crossbind_runtime', 'crossbind_runtime_16k', 'crossbind_runtime_' + target].includes(name),
        'Expected a dedicated crossbind emulator for ' + target);
    if (name.endsWith('_' + target)) {
        const feature = target === 'tv' ? 'android.software.leanback' : 'android.hardware.type.watch';
        assert.ok(features.split(/\r?\n/).includes('feature:' + feature), 'System image missing ' + feature);
    }
    assert.ok(['4096', '16384'].includes(pages), 'Unexpected Android page size');
    if (name.endsWith('_16k')) assert.equal(pages, '16384');
    assert.ok(manifest.startsWith(`package: name='dev.crossbind.${target}'`), 'Wrong fixture APK');
    const minimum = manifest.match(/^minSdkVersion:'(\d+)'/m)?.[1];
    assert.ok(Number(api) >= Number(minimum), 'Android API level below APK minimum');
    const native = manifest.match(/^native-code: (.+)$/m)?.[1].split(' ') ?? [];
    const abi = abis.split(',').find(value => native.includes("'" + value + "'"));
    assert.ok(abi, 'No APK native library matches this Android image');
    return abi;
}
