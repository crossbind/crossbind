import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { extensionPart, withPart } from '../../app/src/utils/appExtensions.js';
import { mergedVerification } from '../../app/src/actions/mavenVerification.js';
import openxr from '../app.js';

const file = path => readFileSync(new URL('../' + path, import.meta.url));
const parts = (platform, options) => extensionPart([withPart(openxr(options))], platform);

test('native opt-ins are explicit and separate from Godot presets', () => {
    for (const invalid of [false, [], null, new Date(), { devices: ['quest'] }, { handTracking: 'false' }, { passthrough: 1 }, { preview: 1 }]) {
        assert.throws(() => openxr(invalid), /crossbind:.*openxr/);
    }
    const android = parts('android');
    assert.deepEqual(android.native[0].options, { handTracking: false, passthrough: false });
    assert.ok(!android.permissions.includes('com.oculus.permission.HAND_TRACKING'));
    const hands = parts('android', { handTracking: true, passthrough: true });
    assert.ok(hands.permissions.includes('com.oculus.permission.HAND_TRACKING'));
    assert.deepEqual(hands.native[0].options, { handTracking: true, passthrough: true });
    assert.equal(hands.java[0].className, 'dev.crossbind.extension.openxr.OpenXR');
    assert.deepEqual(parts('android', { preview: true, handTracking: true }).native[0].options,
        { handTracking: true, passthrough: false, preview: true });
    assert.deepEqual(parts('linux').native, []);
});

test('Android advertises hand tracking on both Pico and Quest only when enabled', () => {
    const manifest = options => readFileSync(parts('android', options).manifests[0].file, 'utf8');
    const base = manifest({ passthrough: true });
    const hands = manifest({ handTracking: true });
    assert.match(base, /android:name="pvr.sdk.version" android:value="OpenXR"/);
    assert.doesNotMatch(base, /handtracking/);
    assert.match(hands, /android:name="handtracking" android:value="1"/);
    assert.match(hands, /android:name="oculus.software.handtracking" android:required="false"/);
    assert.match(base, /<manifest [^>]*android:installLocation="auto"/);
    // Its controllers are sold apart: without hands an app listing it would ask for ones its user may not have.
    assert.match(base, /android:value="quest2\|questpro\|quest3\|quest3s"/);
    assert.match(hands, /android:value="quest2\|questpro\|quest3\|quest3s\|vrglasses"/);
    assert.equal(hands.replace(/^.*handtracking.*\n/gm, '').replace('|vrglasses', ''), base);
});

test('Android verifies both artifacts for its loader and never carries the Windows DLL', () => {
    const { libraries, files, maven } = parts('android');
    assert.ok(libraries.includes('EGL') && libraries.includes('GLESv3'));
    assert.deepEqual(files, []);
    const [{ name, coordinates, verification }] = maven;
    const { version } = withPart(openxr()).app.licenses[0];
    assert.deepEqual(coordinates, [`org.khronos.openxr:openxr_loader_for_android:${version}`]);
    const result = mergedVerification('<verification-metadata><components>', [{ name, xml: readFileSync(verification, 'utf8') }]);
    for (const type of ['aar', 'pom']) {
        assert.ok(result.includes(`<artifact name="openxr_loader_for_android-${version}.${type}">`));
    }
    assert.equal(result.match(/<sha256 value="[a-f0-9]{64}"/g)?.length, 2);
});

test('Windows carries the matching Khronos x64 DLL next to the extension files', () => {
    const { files, libraries, maven } = parts('win32');
    assert.deepEqual(maven, []);
    assert.ok(libraries.includes('opengl32'));
    assert.deepEqual(files[0].paths, ['windows/x64/openxr_loader.dll']);
    // Extracted from the pinned NuGet release in app.js, with the same headers as the Android AAR.
    const digests = {
        'windows/x64/openxr_loader.dll': 'b0d0eed4e2b6aeb3ce529d82daf3daa5db104857d65c872884b4661142366ce2',
        'native/openxr/openxr.h': '183fce845edd297790082fd23b49f78f023be6438eb529ae59e2af5fbc6d8ee4',
        'native/openxr/openxr_platform.h': 'f17e6d752e0065ede9f2a4c8932155acff96462306a2468a67a6ad77484641d8',
        'native/openxr/openxr_platform_defines.h': '7dc30ad27f1082a71f84f5f5adf10762558fc9fe57fdc7628d796d22be3b0dbe',
    };
    for (const [path, sha] of Object.entries(digests)) {
        assert.equal(createHash('sha256').update(file(path)).digest('hex'), sha, path);
    }
});
