import assert from 'node:assert/strict';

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
