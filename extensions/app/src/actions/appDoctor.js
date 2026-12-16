import { adbPath } from './androidDevice.js';
import { installersFor } from './appInstaller.js';
import { DESKTOP_PLATFORMS } from './buildApp.js';
import extensionApi from './extensionApi.js';

const DESKTOP_LABELS = { darwin: 'macOS', linux: 'Linux', win32: 'Windows' };

const withoutPrefix = (text) => text.replace(/^crossbind: /, '');

function adbLine() {
    try {
        return { ok: `adb at ${adbPath()}` };
    } catch (error) {
        return { warn: error.message };
    }
}

// What each installer of a desktop app checks before a build, for each platform this machine builds apps of: a problem
// is a warning, as a project need not build them all.
async function installerLines() {
    const arch = process.arch === 'arm64' ? 'arm64' : 'x64';
    const platforms = Object.keys(DESKTOP_LABELS).filter((platform) => platform !== 'darwin' || process.platform === 'darwin');
    const lines = [];
    for (const platform of platforms) {
        const label = DESKTOP_LABELS[platform];
        const target = { platform, arch, runtimeEnv: 'app' };
        let installers;
        try {
            installers = installersFor(target);
        } catch (error) {
            lines.push({ fail: error.message });
            continue;
        }
        const names = Object.freeze(installers.map(({ name }) => name));
        const problems = [];
        for (const { name, installer } of installers.filter(({ installer: each }) => each.check)) {
            try {
                await installer.check(extensionApi(name, { platform: DESKTOP_PLATFORMS[platform], isGuided: false, target }), Object.freeze({ installers: names }));
            } catch (error) {
                problems.push({ warn: `${name} (${label}): ${withoutPrefix(error.message)}` });
            }
        }
        if (problems.length > 0) lines.push(...problems);
        else if (names.length > 0) lines.push({ ok: `a ${label} app installs with ${names.join(', ')}` });
    }
    return lines;
}

export default async function appDoctor() {
    return [adbLine(), ...await installerLines()];
}
