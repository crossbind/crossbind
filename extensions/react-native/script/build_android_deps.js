import fs from 'node:fs';
import NDK_VERSION from '../ndk.cjs';
import { writeIfChanged } from 'crossbind/kit';
import buildModule, { androidArch } from './module.js';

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

// Build the selected modules before CMake checks its configure inputs. A changed bridge
// list or dependency can require a configure even if no existing source file changed.
const modules = (archs.length ? archs : ['arm64-v8a', 'x86_64']).map(abi =>
    buildModule('android', androidArch(abi), buildType));
const inputs = modules.map(({ file, stamp, source }) => [stamp, source, fs.readFileSync(file, 'utf8')]);
writeIfChanged('.crossbind/deps-stamp', JSON.stringify(inputs));
