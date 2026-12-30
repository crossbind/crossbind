// The app's part: Godot's engine for Android, which opens games made with crossbind godot preview.
import { ENGINE, ENGINE_MINOR } from './src/engine.js';

const VENDORS = '4.3.0';
const GODOT = 'https://github.com/godotengine/godot';
const PLUGIN = 'https://github.com/GodotVR/godot_openxr_vendors';
// vr: false opens games flat, for a device without a headset's features. preview: true lets a preview opened in VR open its game.
const OPTIONS = { vr: true, preview: false };

export default function godot(requested = {}) {
    for (const [key, value] of Object.entries(requested)) {
        if (!Object.hasOwn(OPTIONS, key)) throw new Error(`crossbind: unknown app godot() option ${key}: it takes ${Object.keys(OPTIONS).join(' and ')}.`);
        if (typeof value !== 'boolean') throw new Error(`crossbind: godot() expects a boolean for ${key}.`);
    }
    const options = { ...OPTIONS, ...requested };
    return {
        name: 'godot', contract: 14, root: import.meta.dirname, options,
        gives: { 'app:part': {
            options: { ...options, engine: ENGINE_MINOR },
            android: {
                sources: ['app/native/godot.cpp'],
                java: 'app/android/java', class: 'dev.crossbind.extension.godot.Games',
                manifest: 'app/android/AndroidManifest.xml',
                assets: 'app/boot',
                permissions: ['org.khronos.openxr.permission.OPENXR', 'org.khronos.openxr.permission.OPENXR_SYSTEM'],
                // GodotActivity is a FragmentActivity, which Godot's own list gives to run with alone.
                maven: [`org.godotengine:godot:${ENGINE}.stable`, `org.godotengine:godot-openxr-vendors-meta:${VENDORS}-stable`, 'androidx.fragment:fragment:1.8.6'],
                verification: 'app/android/verification.xml',
            },
            bundled: [
                { name: 'Godot Engine', version: ENGINE, license: 'MIT', file: 'app/LICENSE-godot', source: `${GODOT}/tree/${ENGINE}-stable` },
                { name: 'Godot OpenXR Vendors plugin', version: VENDORS, license: 'MIT', file: 'app/LICENSE-godot-openxr-vendors', source: `${PLUGIN}/tree/${VENDORS}-stable` },
            ],
        } },
    };
}
