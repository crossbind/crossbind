import assert from 'node:assert/strict';
import { test } from 'node:test';
import { verifyProfile } from './profile.mjs';

const tv = "package: name='dev.crossbind.tv'\nminSdkVersion:'31'\nnative-code: 'arm64-v8a' 'armeabi-v7a'";
const wear = "package: name='dev.crossbind.wear'\nminSdkVersion:'33'\nnative-code: 'arm64-v8a' 'x86_64'";
const generic = {
    name: 'crossbind_runtime',
    api: '36',
    pages: '4096',
    features: '',
    abis: 'arm64-v8a,armeabi-v7a',
};

test('the Android fixture requires a dedicated emulator and a matching package, API and ABI', () => {
    assert.equal(verifyProfile('tv', tv, generic), 'arm64-v8a');
    assert.equal(verifyProfile('tv', tv, { ...generic, abis: 'armeabi-v7a' }), 'armeabi-v7a');
    assert.equal(verifyProfile('wear', wear, { ...generic, abis: 'x86_64,arm64-v8a' }), 'x86_64');
    assert.throws(() => verifyProfile('tv', tv, { ...generic, name: 'Pixel_6' }), /dedicated/);
    assert.throws(() => verifyProfile('tv', wear, generic), /Wrong fixture/);
    assert.throws(() => verifyProfile('wear', wear, { ...generic, api: '32' }), /minimum/);
    assert.throws(() => verifyProfile('wear', wear, { ...generic, abis: 'armeabi-v7a' }), /native library/);
});

test('an emulator name alone cannot prove TV, Wear OS or 16 KB coverage', () => {
    const television = { ...generic, name: 'crossbind_runtime_tv', features: 'feature:android.software.leanback' };
    const watch = { ...generic, name: 'crossbind_runtime_wear', features: 'feature:android.hardware.type.watch' };
    const largePages = { ...generic, name: 'crossbind_runtime_16k' };
    assert.equal(verifyProfile('tv', tv, television), 'arm64-v8a');
    assert.equal(verifyProfile('wear', wear, watch), 'arm64-v8a');
    assert.equal(verifyProfile('wear', wear, { ...largePages, pages: '16384' }), 'arm64-v8a');
    assert.throws(() => verifyProfile('wear', wear, television), /dedicated/);
    assert.throws(() => verifyProfile('tv', tv, { ...television, features: television.features + '_only' }), /leanback/);
    assert.throws(() => verifyProfile('wear', wear, { ...watch, features: '' }), /type.watch/);
    assert.throws(() => verifyProfile('tv', tv, largePages), /16384/);
});
