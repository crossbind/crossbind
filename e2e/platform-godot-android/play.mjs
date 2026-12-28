// Check the exported bundle against the public Godot and Google Play extension contracts offline.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import googlePlay from '../../extensions/google-play/index.js';
import fixture from './config.mjs';

export async function checkPlay(project, key, bundle) {
    const cp = process.env.BUNDLETOOL_CLASSPATH;
    assert(cp, 'Set BUNDLETOOL_CLASSPATH for release verification.');
    const { publisher } = googlePlay();
    const { form, needs } = publisher.takes.android;
    const output = fixture.extensions.find(extension => extension.outputs?.[fixture.output]).outputs[fixture.output];
    assert.equal(form, 'aab');
    assert(output.forms.android.includes(form));
    const targets = ['arm64', 'x64'].map(arch => ({ arch, platform: 'android', buildType: 'release' }));
    for (const target of targets) assert(output.runsOn({ ...target, forms: [form] }));
    const facts = settings => output.product.facts({
        project: { root: project }, platform: 'android', buildType: 'release', targets, settings,
        number: process.env.CROSSBIND_BUILD_NUMBER ? Number(process.env.CROSSBIND_BUILD_NUMBER) : undefined,
    });
    assert.equal(needs.isSigned.is, true);
    assert.equal(facts({}).isSigned, false);
    const settings = { ANDROID_KEYSTORE: key, ANDROID_KEY_ALIAS: 'probe', ANDROID_KEYSTORE_PASSWORD: 'android' };
    const product = facts(settings);
    for (const [name, need] of Object.entries(needs)) {
        if ('is' in need) assert.equal(product[name], need.is, need.why);
        else assert(product[name], need.why);
    }
    assert.equal(product.id, 'dev.crossbind.godotprobe');
    const { number } = product;
    execFileSync('jarsigner', ['-verify', '-strict', '-keystore', key, '-storepass', 'android', bundle, 'probe']);
    const bundletool = (...args) => execFileSync('java', ['-cp', cp, 'com.android.tools.build.bundletool.BundleToolMain',
        ...args, '--bundle=' + bundle], { encoding: 'utf8' });
    bundletool('validate');
    const manifest = bundletool('dump', 'manifest');
    assert.equal(manifest.match(/<manifest\b[^>]*\bpackage="([^"]+)"/)?.[1], product.id);
    assert.equal(manifest.match(/android:versionCode="(\d+)"/)?.[1], String(number), 'The AAB versionCode must match the Godot build number.');
    assert.equal(manifest.match(/android:versionName="([^"]+)"/)?.[1], product.version);
    assert.match(manifest, /<uses-sdk\b[^>]*android:minSdkVersion="24"/);
    assert.match(manifest, /<manifest\b[^>]*android:compileSdkVersion="36"/);
    assert.match(manifest, /<uses-sdk\b[^>]*android:targetSdkVersion="36"/);
    assert.doesNotMatch(manifest, /android:debuggable="true"/);

    // Empty settings exclude stored credentials. Without a terminal the publisher cannot offer sign-in.
    const options = { track: publisher.options.track.default };
    const result = await publisher.check({ command: 'upload', options, product, packageNumber: number, settings: {}, terminal: null });
    assert.equal(result.missing?.length, 1);
    assert.match(result.missing[0], /GOOGLE_PLAY_TOKEN/);
    assert.equal(result.session, undefined);
    console.log('Google Play offline:', product.id, 'versionCode', number, 'test-signed AAB verified, no account or upload.');
}
