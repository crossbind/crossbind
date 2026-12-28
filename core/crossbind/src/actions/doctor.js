import fs from 'node:fs';
import path from 'node:path';
import { styleText } from 'node:util';
import machineLines, { fail, ok } from '../utils/doctorMachine.js';
import { execution } from '../run/runner.js';
import loadSystemConfig from '../utils/systemConfig.js';

// crossbind doctor: what this machine and the project in the folder it runs in lack for crossbind's builds, before a
// build stops halfway on it. Each extension of the project that has a doctor says what it checks, under its name. It
// asks nothing and changes nothing, so it runs anywhere, CI too, and gives how many problems it found.

const CONFIG_FILES = ['js', 'mjs', 'cjs', 'ts', 'json'].map((extension) => `crossbind.config.${extension}`);
const MARKS = { ok: ['✓', 'green'], warn: ['!', 'yellow'], fail: ['✗', 'red'] };
const LEVELS = Object.keys(MARKS);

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

// The project in `cwd`, as its config loads: its lines, the platforms its config names, and whether it is an app's.
async function projectSection(cwd, system) {
    if (!['package.json', ...CONFIG_FILES].some((name) => fs.existsSync(path.join(cwd, name)))) {
        return { lines: [], platforms: null, isApp: false };
    }
    let config;
    try {
        const { loadProject } = await import('../config/project.js');
        config = await loadProject();
    } catch (error) {
        return { lines: [fail(`the project's config does not load: ${withoutPrefix(error.message)}`)], platforms: null, isApp: false };
    }
    const file = CONFIG_FILES.find((name) => fs.existsSync(path.join(cwd, name)));
    const listed = config.extensions ?? [];
    const lines = [
        ok(file ? `${file} loads` : 'no crossbind.config.js: the project builds with the defaults'),
        ...(listed.length > 0 ? [ok(`extensions: ${listed.map(({ name }) => name).join(', ')}`)] : []),
    ];
    const { crossbindExtensions } = await import('../utils/crossbindExtensions.js');
    const own = await caught(lines, () => crossbindExtensions()) ?? [];
    const { hostOf } = await import('../utils/appProject.js');
    const hostExtension = hostOf(listed);
    const isApp = Boolean(hostExtension);
    const platforms = config.target?.platform ? [config.target.platform] : null;
    let runner = null;
    try {
        runner = execution({ system, extensions: listed });
    } catch {
        // The machine's section says the runner is invalid.
    }
    const { exportOf, projectOf } = await import('../config/loadConfig.js');
    const { pageOutputs, toolOf } = await import('../page/build.js');
    const pages = listed.flatMap(pageOutputs);
    if (pages.length) {
        const page = projectOf(config)?.config.page;
        const tools = await caught(lines, () => new Set(pages.map(output => toolOf({ root: cwd }, page, output).name)));
        for (const name of tools ?? []) lines.push(ok(`the page builds with ${name}`));
    }
    for (const extension of [...listed, ...own.filter(item => !listed.some(({ name }) => name === item.name))].filter(({ doctor }) => doctor)) {
        const api = doctorApi(config, { exportOf, runner, platforms }, extension.name);
        const host = extension.host && (await import('../utils/appProject.js')).hostProject(config);
        lines.push(...await extensionLines(extension, host ? { ...api, host, settings: system } : api));
    }
    return {
        lines, platforms, extensions: listed, isApp, name: config.general.name,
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
    const machine = machineLines({ system, platforms: project.platforms, extensions: project.extensions });
    printLines(print, 'This machine', machine);
    if (project.lines.length > 0) printLines(print, `\nThis project${project.name ? ` (${project.name})` : ''}`, project.lines);
    else print(`\nNo project in ${cwd}: crossbind doctor checks the one in the folder it runs in.`);
    if (project.isApp) print('\nWhat each store takes, and the keys that sign the app: crossbind store, crossbind key.');
    const all = [...machine, ...project.lines];
    const problems = all.filter(({ level }) => level === 'fail').length;
    const warnings = all.filter(({ level }) => level === 'warn').length;
    if (problems > 0) print(`\n${styleText('red', `${plural(problems, 'problem')}${warnings > 0 ? `, ${plural(warnings, 'warning')}` : ''}`)}: a build stops on a problem.`);
    else if (warnings > 0) print(`\n${styleText('yellow', plural(warnings, 'warning'))}, no problems.`);
    else print(`\n${styleText('green', 'No problems.')}`);
    return problems;
}
