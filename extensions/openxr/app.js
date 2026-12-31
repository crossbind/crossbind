// Both hosts link their own GL implementation. Android's loader comes from its AAR.
// The Windows host loads only the copy in this extension's read-only files.
const sources = ['bridge', 'session', 'graphics', 'draw', 'scene'].map(name => `native/${name}.cpp`);
const version = '1.1.65';
const release = `https://github.com/KhronosGroup/OpenXR-SDK-Source/releases/download/release-${version}`;

export default function openxr(requested = {}) {
    if (!requested || typeof requested !== 'object' || ![Object.prototype, null].includes(Object.getPrototypeOf(requested))) {
        throw new Error('crossbind: openxr() takes an object with handTracking, passthrough and preview.');
    }
    for (const [key, value] of Object.entries(requested)) {
        if (!['handTracking', 'passthrough', 'preview'].includes(key)) throw new Error(`crossbind: unknown app openxr() option ${key}.`);
        if (typeof value !== 'boolean') throw new Error(`crossbind: openxr() expects a boolean for ${key}.`);
    }
    const { handTracking = false, passthrough = false } = requested;
    const options = { handTracking, passthrough };
    if (Object.hasOwn(requested, 'preview') && requested.preview === true) options.preview = true;
    return {
        name: 'openxr', contract: 15, root: import.meta.dirname, options,
        gives: { 'app:part': {
            options,
            windows: {
                sources, libraries: ['opengl32', 'gdi32', 'user32'],
                files: ['windows/x64/openxr_loader.dll'],
            },
            android: {
                sources, libraries: ['EGL', 'GLESv3', 'android', 'dl', 'log'],
                java: 'android/java', class: 'dev.crossbind.extension.openxr.OpenXR',
                // Pico reads an integer from the activity's application metadata at startup.
                manifest: handTracking ? 'android/AndroidManifest-hands.xml' : 'android/AndroidManifest.xml',
                // A window remains the launcher and supplies the store's supported devices.
                hybridManifests: ['android/AndroidManifest-hybrid.xml', ...(handTracking ? ['android/AndroidManifest-hybrid-hands.xml'] : [])],
                permissions: [
                    'org.khronos.openxr.permission.OPENXR', 'org.khronos.openxr.permission.OPENXR_SYSTEM',
                    ...(handTracking ? ['com.oculus.permission.HAND_TRACKING'] : []),
                ],
                maven: [`org.khronos.openxr:openxr_loader_for_android:${version}`],
                verification: 'android/verification.xml',
                tv: false,
            },
            bundled: [{
                name: 'OpenXR Loader', version, license: 'Apache-2.0', file: 'LICENSE-OpenXR',
                source: `${release}/OpenXR.Loader.${version}.nupkg`,
                sha256: '05638c526f07ba3a5f1084bbc3308d654d5167f844ffa1e35515325cb72e0c34',
                notes: 'Khronos OpenXR SDK headers and Windows x64 loader. Android uses the corresponding Maven AAR, verified by Gradle.',
            }],
        } },
    };
}
