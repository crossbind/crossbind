import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import openxr from '../../index.js';
import { parseConfig } from '../../../godot/src/configFile.js';

function context(t, platform = 'android', { plugin = false } = {}) {
    const root = fs.mkdtempSync(path.join(import.meta.dirname, '.project-'));
    t.after(() => fs.rmSync(root, { recursive: true, force: true }));
    if (plugin) {
        const addon = path.join(root, 'addons', 'godotopenxrvendors');
        fs.mkdirSync(addon, { recursive: true });
        fs.writeFileSync(path.join(addon, 'plugin.gdextension'), '[configuration]\nandroid_aar_plugin=true\n');
    }
    return {
        platform,
        project: { root, godot: '4.6' },
        config: parseConfig('[xr]\nopenxr/enabled=true\nshaders/enabled=true\n'),
        preset: { name: 'Headset', options: { 'gradle_build/use_gradle_build': true } },
    };
}

const overrides = (context, options) => openxr(options).gives['godot:export'](context);

test('validates device and feature requests when reading the config', () => {
    assert.deepEqual(openxr().options.devices, ['quest', 'pico', 'androidxr', 'steamvr']);
    for (const devices of [[], ['quest', 'quest'], ['unknown'], new Array(1), 'quest', null]) {
        assert.throws(() => openxr({ devices }), /devices/);
    }
    assert.throws(() => openxr(null), /takes an object/);
    assert.throws(() => openxr(new Date()), /takes an object/);
    assert.throws(() => openxr({ typo: true }), /unknown openxr/);
    assert.throws(() => openxr({ handTracking: 1 }), /boolean for handTracking/);
    assert.throws(() => openxr({ passthrough: 'true' }), /boolean for passthrough/);
});

test('a single Android APK can use the built-in OpenXR loader without vendor settings', t => {
    const android = context(t);
    const original = structuredClone(android);
    assert.deepEqual(overrides(android), { 'xr_features/xr_mode': 1 });
    assert.deepEqual(overrides(android, { devices: ['pico'] }), { 'xr_features/xr_mode': 1 });
    assert.deepEqual(android, original);
    assert.throws(() => overrides(android, { devices: ['steamvr'] }), /Android needs/);
    android.project.godot = '4.5';
    assert.throws(() => overrides(android), /4\.6/);
    android.project.godot = '4.10';
    android.preset.options['gradle_build/use_gradle_build'] = false;
    assert.throws(() => overrides(android), /Use Gradle Build/);
});

test('reads platform and custom feature overrides instead of exporting with XR disabled', t => {
    const android = context(t);
    android.config = parseConfig('[xr]\nopenxr/enabled.android=true\nshaders/enabled.vr=true\n');
    assert.throws(() => overrides(android), /shaders\/enabled=true/);
    android.preset.custom_features = 'demo, vr';
    assert.equal(overrides(android)['xr_features/xr_mode'], 1);
    android.config.xr['shaders/enabled.arm64'] = false;
    android.preset.custom_features = '';
    assert.throws(() => overrides(android), /shaders\/enabled.arm64=true/);
    android.config.xr['openxr/enabled'] = true;
    android.config.xr['openxr/enabled.android'] = false;
    assert.throws(() => overrides(android), /openxr\/enabled.android=true/);
});

test('SteamVR uses the active desktop runtime and no Android settings', t => {
    for (const platform of ['windows', 'linux']) {
        const desktop = context(t, platform);
        desktop.preset.options = {};
        assert.deepEqual(overrides(desktop, { devices: ['steamvr'] }), {});
        assert.throws(() => overrides(desktop, { devices: ['quest'] }), /steamvr/);
        assert.throws(() => overrides(desktop, { handTracking: true }), /hand_tracking=true/);
        desktop.config.xr['openxr/extensions/hand_tracking'] = true;
        assert.deepEqual(overrides(desktop, { handTracking: true }), {});
    }
    assert.throws(() => overrides(context(t, 'macos')), /devices for macos/);
});

test('Quest hands and passthrough need the project settings and the vendor add-on', t => {
    const request = { devices: ['quest', 'steamvr'], handTracking: true, passthrough: true };
    const settings = { 'openxr/extensions/hand_tracking': true, 'openxr/extensions/meta/passthrough': true };
    const bare = context(t);
    Object.assign(bare.config.xr, settings);
    assert.throws(() => overrides(bare, request), /OpenXR Vendors/);
    const quest = context(t, 'android', { plugin: true });
    assert.throws(() => overrides(quest, request), /hand_tracking=true/);
    quest.config.xr['openxr/extensions/hand_tracking'] = true;
    assert.throws(() => overrides(quest, request), /passthrough=true/);
    Object.assign(quest.config.xr, settings);
    quest.preset.options['meta_xr_features/passthrough'] = 2;
    assert.deepEqual(overrides(quest, request), {
        'xr_features/xr_mode': 1,
        'xr_features/enable_meta_plugin': true,
        'gradle_build/target_sdk': '34',
        'package/exclude_from_recents': true,
        'meta_xr_features/hand_tracking': 1,
        'meta_xr_features/passthrough': 2,
    });
    quest.preset.options['gradle_build/target_sdk'] = '35';
    assert.equal('gradle_build/target_sdk' in overrides(quest, request), false);
    quest.preset.options['gradle_build/target_sdk'] = '';
    assert.equal(overrides(quest, request)['gradle_build/target_sdk'], '34');
    assert.throws(() => overrides(quest, { ...request, handTracking: false }), /hand_tracking=false/);
    assert.throws(() => overrides(quest, { ...request, passthrough: false }), /passthrough=false/);
});

test('one vendor per preset, including Pico hands without Meta manifest flags', t => {
    const pico = context(t, 'android', { plugin: true });
    pico.config.xr['openxr/extensions/hand_tracking'] = true;
    pico.preset.options['pico_xr_features/hand_tracking'] = 2;
    assert.throws(() => overrides(pico, { handTracking: true }), /one Android vendor/);
    pico.preset.options['xr_features/enable_pico_plugin'] = true;
    assert.throws(() => overrides(pico, { passthrough: true }), /meta\/passthrough=true/);
    pico.config.xr['openxr/extensions/meta/passthrough'] = true;
    assert.deepEqual(overrides(pico, { handTracking: true, passthrough: true }), {
        'xr_features/xr_mode': 1,
        'xr_features/enable_pico_plugin': true,
        'pico_xr_features/hand_tracking': 2,
    });
    assert.throws(() => overrides(pico, { devices: ['quest'] }), /does not match/);
    pico.preset.options['xr_features/enable_meta_plugin'] = true;
    assert.throws(() => overrides(pico), /multiple OpenXR vendors/);
});

test('Android XR takes its own vendor plugin and minimum SDK, hands from the project and passthrough from the game', t => {
    const headset = context(t, 'android', { plugin: true });
    const request = { devices: ['androidxr'], handTracking: true, passthrough: true };
    headset.config.xr['openxr/extensions/hand_tracking'] = true;
    const expected = { 'xr_features/xr_mode': 1, 'xr_features/enable_androidxr_plugin': true, 'gradle_build/min_sdk': '34' };
    assert.deepEqual(overrides(headset, request), expected);
    headset.preset.options['gradle_build/min_sdk'] = '33';
    assert.deepEqual(overrides(headset, request), expected);
    headset.preset.options['gradle_build/min_sdk'] = '35';
    assert.equal('gradle_build/min_sdk' in overrides(headset, request), false);
    headset.config.xr['openxr/environment_blend_mode'] = 2;
    assert.throws(() => overrides(headset, { ...request, passthrough: false }), /openxr\/environment_blend_mode=0/);
    headset.preset.options['xr_features/enable_meta_plugin'] = true;
    assert.throws(() => overrides(headset, request), /selects meta, which does not match openxr\(\) devices androidxr/);
});
