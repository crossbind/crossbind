import fs from 'node:fs';
import NDK_VERSION from '../ndk.cjs';
import {
    state, buildDependencies, getDependenciesStamp, getTargetParams,
    computeInputStamp, languageInputs,
} from './crossbind.js';

const buildType = (process.argv[2] || 'Release').toLowerCase();
const archs = (process.argv[3] || '').split(',').map((s) => s.trim()).filter(Boolean);
const appNdk = process.argv[4] || '';

// crossbind's Android libraries link the libc++_shared.so of the NDK its images build with, and the app ships the one of
// the NDK it builds with: an older one lacks symbols they need, and the app would not start.
const isOlderVersion = (version, than) => {
    const [a, b] = [version, than].map((value) => value.split('.').map(Number));
    const differs = a.findIndex((part, i) => part !== (b[i] ?? 0));
    return differs !== -1 && a[differs] < (b[differs] ?? 0);
};
if (!appNdk || isOlderVersion(appNdk, NDK_VERSION)) {
    console.error(`crossbind: this app builds with ${appNdk ? `NDK ${appNdk}` : "the Android Gradle plugin's default NDK"}; crossbind's Android libraries need NDK ${NDK_VERSION} or newer: set ndkVersion in android/build.gradle, as "plugins": ["crossbind"] does for an Expo app.`);
    process.exit(1);
}

await buildDependencies({
    targetParams: getTargetParams({
        platform: ['android'],
        ...(archs.length > 0 ? { arch: archs } : {}),
        runtime: ['mt'],
        buildType: [buildType],
    }, true),
});

// The app's own code in a language crossbind binds feeds the archives the configure links (build_android.js), so its
// files AND their content must bust the configure too: a NEW import of a package used to link an archive without its
// bridge until a manual .cxx wipe, and a body edit changes only the source its bridge includes. Its runtime counts too.
function appLanguageStamp() {
    return computeInputStamp([], [], languageInputs({
        roots: [state.config.paths.project, ...state.config.paths.native], cache: state.config.paths.cache, runtime: true,
    }), 'app-languages');
}

// CMakeLists registers this file as CMAKE_CONFIGURE_DEPENDS: when the consumed
// rebuilt-dependency set changes, ninja re-runs the CMake configure on its own.
const stamp = `${getDependenciesStamp()}:${appLanguageStamp()}`;
const stampFile = `${state.config.paths.cache}/deps-stamp`;
fs.mkdirSync(state.config.paths.cache, { recursive: true });
// Only on change: a fresh mtime would make ninja re-run the configure every build.
if (!fs.existsSync(stampFile) || fs.readFileSync(stampFile, 'utf8') !== stamp) {
    fs.writeFileSync(stampFile, stamp);
}
console.log(`CROSSBIND_DEPS_STAMP=${stamp}`);
