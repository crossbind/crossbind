import { adbPath } from './androidDevice.js';
import { installersFor } from './extensionsInApp.js';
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
        const installers = installersFor(platform);
        const names = Object.freeze(installers.map(({ name }) => name));
        const problems = [];
        for (const { name, packager } of installers.filter(({ packager: each }) => each.check)) {
            try {
                const current = DESKTOP_PLATFORMS[platform];
                const { project, app } = extensionApi(name, { platform: current, isGuided: false });
                await packager.check({ platform: current, arch, product: app, project });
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
