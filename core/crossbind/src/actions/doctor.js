import fs from 'node:fs';
import path from 'node:path';
import { styleText } from 'node:util';
import machineLines, { fail, ok, warn } from '../utils/doctorMachine.js';
import { chosenRunner } from '../utils/selectRunner.js';
import loadSystemConfig from '../utils/systemConfig.js';

// crossbind doctor: what this machine and the project in the folder it runs in lack for crossbind's builds, before a
// build stops halfway on it. Each extension of the project that has a doctor says what it checks, under its name. It
// asks nothing and changes nothing, so it runs anywhere, CI too, and gives how many problems it found.

const CONFIG_FILES = ['js', 'mjs', 'cjs', 'ts', 'json'].map((extension) => `crossbind.config.${extension}`);
const MARKS = { ok: ['✓', 'green'], warn: ['!', 'yellow'], fail: ['✗', 'red'] };
const LEVELS = Object.keys(MARKS);
const DESKTOP_LABELS = { darwin: 'macOS', linux: 'Linux', win32: 'Windows' };

const withoutPrefix = (text) => text.replace(/^crossbind: /, '');
const plural = (count, word) => `${count} ${word}${count === 1 ? '' : 's'}`;

const isLine = (line) => line !== null && typeof line === 'object' && !Array.isArray(line)
    && Object.keys(line).length === 1 && LEVELS.includes(Object.keys(line)[0]) && typeof Object.values(line)[0] === 'string';

// The lines an extension's doctor gives, under its name: each { ok }, { warn } or { fail } with its text. One that throws,
// or gives what is no such line, says so as a fail of its own, and the others still run.
export async function extensionLines({ name, doctor }, api) {
    let given;
    try {
        given = (await doctor(api)) ?? [];
    } catch (error) {
        return [fail(`${name}'s doctor failed: ${withoutPrefix(error.message)}`)];
    }
    if (!Array.isArray(given) || !given.every(isLine)) {
        return [fail(`${name}'s doctor gives no list of lines, as [{ ok: 'text' }, { warn: 'text' }, { fail: 'text' }] are.`)];
    }
    return given.map((line) => {
        const [[level, text]] = Object.entries(line);
        return { level, text: `${name}: ${withoutPrefix(text)}` };
    });
}

// What an extension's doctor reads: the project, crossbind.config.js's export, what the project's graph declares to
// the extension, as conan({ zlib: '1.3.2' }) does, where toolchain steps run, and the platforms the config names, else
// null.
export const doctorApi = (config, { exportOf, runner, platforms }, name) => Object.freeze({
    project: Object.freeze({ root: config.paths.project, name: config.general.name }),
    config: exportOf(config) ?? {},
    packages: config.packages?.[name] ?? {},
    runner,
    platforms,
});

async function caught(lines, fn) {
    try {
        return await fn();
    } catch (error) {
        lines.push(fail(error.message));
        return null;
    }
}

// The page's tool, and whether crossbind app preview runs on it as the tool's integration checks it.
async function toolLines() {
    const { appTool } = await import('./appTool.js');
    const { previewedTool } = await import('./appPreview.js');
    const owner = appTool();
    if (!owner.integration.tool.previews) return [ok(`the page builds with ${owner.name}`)];
    try {
        const tool = previewedTool(owner);
        return [ok(`the page builds with ${tool.name ?? owner.name}, which crossbind app preview runs`)];
    } catch (error) {
        return [ok(`the page builds with ${owner.name}`), warn(`crossbind app preview: ${withoutPrefix(error.message)}`)];
    }
}

async function adbLine() {
    const { adbPath } = await import('./androidDevice.js');
    try {
        return ok(`adb at ${adbPath()}`);
    } catch (error) {
        return warn(error.message);
    }
}

// What each installer of a desktop app checks before a build, for each platform this machine builds apps of: a problem
// is a warning, as a project need not build them all.
async function installerLines() {
    const { installersFor } = await import('./appInstaller.js');
    const { DESKTOP_PLATFORMS } = await import('./buildApp.js');
    const { default: extensionApi } = await import('./extensionApi.js');
    const arch = process.arch === 'arm64' ? 'arm64' : 'x64';
    const platforms = Object.keys(DESKTOP_LABELS).filter((platform) => platform !== 'darwin' || process.platform === 'darwin');
    const lines = [];
    for (const platform of platforms) {
        const label = DESKTOP_LABELS[platform];
        const target = { platform, arch, runtimeEnv: 'app' };
        const installers = await caught(lines, () => installersFor(target));
        if (!installers) continue;
        const names = Object.freeze(installers.map(({ name }) => name));
        const problems = [];
        for (const { name, installer } of installers.filter(({ installer: each }) => each.check)) {
            try {
                await installer.check(extensionApi(name, { platform: DESKTOP_PLATFORMS[platform], isGuided: false, target }), Object.freeze({ installers: names }));
            } catch (error) {
                problems.push(warn(`${name} (${label}): ${withoutPrefix(error.message)}`));
            }
        }
        if (problems.length > 0) lines.push(...problems);
        else if (names.length > 0) lines.push(ok(`a ${label} app installs with ${names.join(', ')}`));
    }
    return lines;
}

// What an app's project has beyond any project's: the host's own extensions, the page's tool, adb and the installers.
async function appLines(lines) {
    const { ownExtensions } = await import('../utils/appExtensions.js');
    const { default: resolveAppHostRoot } = await import('../utils/resolveAppHost.js');
    const host = await caught(lines, () => ownExtensions(resolveAppHostRoot())) ?? [];
    lines.push(...(await caught(lines, toolLines) ?? []), await adbLine(), ...await installerLines());
    return host;
}

// The project in `cwd`, as its config loads: its lines, the platforms its config names, and whether it is an app's.
async function projectSection(cwd, system) {
    if (!['package.json', ...CONFIG_FILES].some((name) => fs.existsSync(path.join(cwd, name)))) {
        return { lines: [], platforms: null, isApp: false };
    }
    let state;
    try {
        ({ default: state } = await import('../state/index.js'));
    } catch (error) {
        return { lines: [fail(`the project's config does not load: ${withoutPrefix(error.message)}`)], platforms: null, isApp: false };
    }
    const { config } = state;
    const file = CONFIG_FILES.find((name) => fs.existsSync(path.join(cwd, name)));
    const listed = config.extensions ?? [];
    const lines = [
        ok(file ? `${file} loads` : 'no crossbind.config.js: the project builds with the defaults'),
        ...(listed.length > 0 ? [ok(`extensions: ${listed.map(({ name }) => name).join(', ')}`)] : []),
    ];
    const { crossbindExtensions } = await import('../utils/crossbindExtensions.js');
    const own = await caught(lines, () => crossbindExtensions()) ?? [];
    const { isAppProject } = await import('../utils/appProject.js');
    const isApp = isAppProject(config);
    const host = isApp ? await appLines(lines) : [];
    const platforms = config.target?.platform ? [config.target.platform] : null;
    let runner = null;
    try {
        runner = chosenRunner(system);
    } catch {
        // The machine's section says the runner is invalid.
    }
    const { exportOf } = await import('../state/loadConfig.js');
    for (const extension of [...listed, ...own, ...host].filter(({ doctor }) => doctor)) {
        lines.push(...await extensionLines(extension, doctorApi(config, { exportOf, runner, platforms }, extension.name)));
    }
    return {
        lines, platforms, isApp, name: config.general.name,
    };
}

function printLines(print, title, lines) {
    print(title);
    lines.forEach(({ level, text }) => {
        const [mark, color] = MARKS[level];
        print(`  ${styleText(color, mark)} ${withoutPrefix(text)}`);
    });
}

// Prints what doctor found and gives how many problems: each fail is one, as a build would stop on it.
export default async function doctor({ cwd = process.cwd(), print = console.log, system = loadSystemConfig() } = {}) {
    const project = await projectSection(cwd, system);
    const machine = machineLines({ system, platforms: project.platforms });
    printLines(print, 'This machine', machine);
    if (project.lines.length > 0) printLines(print, `\nThis project${project.name ? ` (${project.name})` : ''}`, project.lines);
    else print(`\nNo project in ${cwd}: crossbind doctor checks the one in the folder it runs in.`);
    if (project.isApp) print('\nWhat each store takes, and the keys that sign the app: crossbind app store, crossbind app key.');
    const all = [...machine, ...project.lines];
    const problems = all.filter(({ level }) => level === 'fail').length;
    const warnings = all.filter(({ level }) => level === 'warn').length;
    if (problems > 0) print(`\n${styleText('red', `${plural(problems, 'problem')}${warnings > 0 ? `, ${plural(warnings, 'warning')}` : ''}`)}: a build stops on a problem.`);
    else if (warnings > 0) print(`\n${styleText('yellow', plural(warnings, 'warning'))}, no problems.`);
    else print(`\n${styleText('green', 'No problems.')}`);
    return problems;
}
