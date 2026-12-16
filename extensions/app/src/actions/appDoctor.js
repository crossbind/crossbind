import { adbPath } from './androidDevice.js';
import { installersFor } from './appInstaller.js';
import { appTool } from './appTool.js';
import { DESKTOP_PLATFORMS } from './buildApp.js';
import extensionApi from './extensionApi.js';

const DESKTOP_LABELS = { darwin: 'macOS', linux: 'Linux', win32: 'Windows' };

const withoutPrefix = (text) => text.replace(/^crossbind: /, '');

const isPlainObject = (value) => value !== null && typeof value === 'object' && !Array.isArray(value);

// What the tool's integration says of a preview on it, once its tool.previews has checked the project's tool: the tool
// as the preview names it, and the arguments that make its build write the page into a folder, emptied first, which
// --cloud uploads; either null where it says no more than that it previews.
export function previewedTool({ name: owner, integration, context }) {
    const { previews } = integration.tool;
    const said = (typeof previews === 'function' ? previews(context) : null) ?? {};
    if (!isPlainObject(said) || !['undefined', 'string'].includes(typeof said.name) || !['undefined', 'function'].includes(typeof said.buildArgs)) {
        throw new Error(`crossbind: ${owner}'s tool.previews gives no { name, buildArgs } as a preview takes them: the tool's name as text, and a function of the folder its build writes into.`);
    }
    return { owner, name: said.name ?? null, buildArgs: said.buildArgs ?? null };
}

// The page's tool, and whether crossbind app preview runs on it as the tool's integration checks it.
function toolLines() {
    const owner = appTool();
    if (!owner.integration.tool.previews) return [{ ok: `the page builds with ${owner.name}` }];
    try {
        const tool = previewedTool(owner);
        return [{ ok: `the page builds with ${tool.name ?? owner.name}, which crossbind app preview runs` }];
    } catch (error) {
        return [{ ok: `the page builds with ${owner.name}` }, { warn: `crossbind app preview: ${withoutPrefix(error.message)}` }];
    }
}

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

// What an app's project has beyond any project's, which crossbind doctor shows under the host's name: the page's tool,
// adb and the installers.
export default async function appDoctor() {
    let tool;
    try {
        tool = toolLines();
    } catch (error) {
        tool = [{ fail: error.message }];
    }
    return [...tool, adbLine(), ...await installerLines()];
}
