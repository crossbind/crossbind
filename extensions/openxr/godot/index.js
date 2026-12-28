import fs from 'node:fs';
import path from 'node:path';

// The vendor plugin of each device that runs Android.
const ANDROID = { quest: 'meta', pico: 'pico', androidxr: 'androidxr' };
const DEVICES = [...Object.keys(ANDROID), 'steamvr'];
const FEATURES = ['handTracking', 'passthrough'];
const VENDORS = ['meta', 'pico', 'khronos', 'lynx', 'magicleap', 'androidxr'];
const VENDOR_PLUGIN = 'addons/godotopenxrvendors/plugin.gdextension';
// Godot's xr/openxr/environment_blend_mode.
const OPAQUE = 0;
// The lowest Android API that Google takes for Android XR.
const ANDROID_XR_SDK = 34;
// The one target SDK that Meta's store takes for a VR app. Godot's own default is higher.
const META_TARGET_SDK = 34;
const toggle = vendor => `xr_features/enable_${vendor}_plugin`;

export function checkedGodotOptions(requested = {}) {
    if (!requested || typeof requested !== 'object' || ![Object.prototype, null].includes(Object.getPrototypeOf(requested))) {
        throw new Error('crossbind: openxr() takes an object with devices, handTracking and passthrough.');
    }
    for (const key of Object.keys(requested)) {
        if (key === 'devices') continue;
        if (!FEATURES.includes(key)) throw new Error(`crossbind: unknown openxr() option ${key}.`);
        if (typeof requested[key] !== 'boolean') throw new Error(`crossbind: openxr() expects a boolean for ${key}.`);
    }
    const { devices = DEVICES } = requested;
    if (!Array.isArray(devices) || !devices.length || new Set(devices).size !== devices.length || ![...devices].every(device => DEVICES.includes(device))) {
        throw new Error(`crossbind: openxr({ devices }) takes a nonempty array of ${DEVICES.join(', ')}, each at most once.`);
    }
    return { ...requested, devices: [...devices] };
}

// Godot's EditorExportPreset.get_project_setting reads the first matching feature override,
// so a project can opt in for the headset preset alone, as openxr/enabled.android=true.
function xrSettings({ config, preset, platform }) {
    const xr = config.xr ?? {};
    const android = platform === 'android';
    const features = new Set([
        platform, android ? 'mobile' : 'pc',
        android ? 'arm64' : preset.options['binary_format/architecture'] ?? 'x86_64',
        ...(preset.custom_features ?? '').split(',').map(name => name.trim()).filter(Boolean),
    ]);
    return (key, wanted = true, unset = false) => {
        const override = Object.keys(xr).find(name => name.startsWith(key + '.')
            && name.split('.').slice(1).some(tag => features.has(tag.trim().toLowerCase())));
        const setting = override ?? key;
        if ((xr[setting] ?? unset) !== wanted) {
            throw new Error(`crossbind: openxr() needs xr/${setting}=${wanted} in project.godot for ${preset.name}.`);
        }
    };
}

// One Android export can load one vendor. Godot 4.6+ can also produce a generic
// OpenXR APK with its built-in Khronos loader, permissions and immersive intent.
function androidVendor({ project, preset }, { devices, handTracking, passthrough }) {
    const mobile = devices.filter(device => device !== 'steamvr');
    if (!mobile.length) throw new Error('crossbind: openxr() on Android needs quest, pico or androidxr in devices.');
    const enabled = VENDORS.filter(name => preset.options[toggle(name)] === true);
    if (enabled.length > 1) throw new Error(`crossbind: ${preset.name} enables multiple OpenXR vendors (${enabled.join(', ')}). Choose one per Android preset.`);
    const installed = fs.statSync(path.join(project.root, VENDOR_PLUGIN), { throwIfNoEntry: false })?.isFile();
    const available = mobile.map(device => ANDROID[device]);
    const vendor = enabled[0] ?? (installed && available.length === 1 ? available[0] : undefined);
    if (vendor && vendor !== 'khronos' && !available.includes(vendor)) {
        throw new Error(`crossbind: ${preset.name} selects ${vendor}, which does not match openxr() devices ${mobile.join(', ')}.`);
    }
    if ((vendor || handTracking || passthrough) && !installed) {
        throw new Error(`crossbind: ${preset.name} needs the Godot OpenXR Vendors add-on at ${VENDOR_PLUGIN}.`);
    }
    if ((handTracking || passthrough) && (!vendor || vendor === 'khronos')) {
        throw new Error(`crossbind: select one Android vendor for hand tracking or passthrough. Enable the Meta, Pico or Android XR plugin in ${preset.name}, or name one Android device in openxr().`);
    }
    return vendor;
}

// Overrides last for one export. Project settings affect the XR runtime itself and
// the vendor's manifest, so require the project to opt in before enabling features.
export function godotOverrides(context, options) {
    const { platform, preset, project } = context;
    if (platform !== 'android' && (!['windows', 'linux'].includes(platform) || !options.devices.includes('steamvr'))) {
        throw new Error(`crossbind: openxr() supports quest, pico and androidxr on Android and steamvr on Windows or Linux. Check devices for ${platform}.`);
    }
    const requireSetting = xrSettings(context);
    requireSetting('openxr/enabled');
    requireSetting('shaders/enabled');
    if (options.handTracking !== undefined) requireSetting('openxr/extensions/hand_tracking', options.handTracking);
    // Godot uses the PC's active OpenXR runtime. No Android plugin or preset settings apply.
    if (platform !== 'android') return {};
    const [major, minor] = (project.godot ?? '').split('.').map(Number);
    if (!(major > 4 || (major === 4 && minor >= 6))) {
        throw new Error('crossbind: Android OpenXR exports need a Godot 4.6 or later project.');
    }
    if (preset.options['gradle_build/use_gradle_build'] !== true) {
        throw new Error(`crossbind: OpenXR on Android needs the Android build template and Use Gradle Build enabled in ${preset.name}.`);
    }
    const vendor = androidVendor(context, options);
    const { handTracking, passthrough } = options;
    const isAndroidXr = vendor === 'androidxr';
    // Pico and Meta both use the vendor add-on's XR_FB_passthrough extension. On Android XR a game needs none to blend the room in.
    if (passthrough !== undefined && !isAndroidXr) requireSetting('openxr/extensions/meta/passthrough', passthrough);
    else if (passthrough === false) requireSetting('openxr/environment_blend_mode', OPAQUE, OPAQUE);
    const overrides = { 'xr_features/xr_mode': 1 };
    if (vendor) overrides[toggle(vendor)] = true;
    if (isAndroidXr && Number(preset.options['gradle_build/min_sdk'] ?? 0) < ANDROID_XR_SDK) overrides['gradle_build/min_sdk'] = `${ANDROID_XR_SDK}`;
    if (vendor === 'meta') {
        // Meta's store asks both of a VR app.
        overrides['package/exclude_from_recents'] = true;
        if (!preset.options['gradle_build/target_sdk']) overrides['gradle_build/target_sdk'] = `${META_TARGET_SDK}`;
    }
    // In OpenXR Vendors, 1 means optional on Meta and low frequency for Pico hands.
    // Preserve an explicit required or high frequency preset choice (2). Android XR's manifest follows the project's setting.
    if (handTracking && !isAndroidXr) {
        const key = `${vendor}_xr_features/hand_tracking`;
        overrides[key] = preset.options[key] === 2 ? 2 : 1;
    }
    if (passthrough && vendor === 'meta') {
        overrides['meta_xr_features/passthrough'] = preset.options['meta_xr_features/passthrough'] === 2 ? 2 : 1;
    }
    return overrides;
}
