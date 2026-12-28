// The core's part that makes a page with the project's own tool. It names no tool, no app and no preview.
import fs from 'node:fs';
import path from 'node:path';

import { projectOf } from '../config/loadConfig.js';
import { projectIntegrations } from '../integration/crossbind.js';
import { stop } from '../publish/terminal.js';
import { startProgram } from './session.js';

const inWords = (names) => (names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names.at(-1)}` : names[0]);

// An output can have separate specifications for different platforms.
export function pageOutputs({ outputs = {} }) {
    return Object.keys(outputs).filter(name => [outputs[name]].flat().some(spec => spec?.page));
}

// The tool that makes the project's page: the one whose config the project has, else the one its config names, or the command there.
export function toolOf(project, said, output) {
    if (Array.isArray(said) && said.length && said.every((word) => typeof word === 'string' && word)) return { name: said[0], build: () => said };
    const tools = projectIntegrations(project.root).filter(({ integration }) => integration.tool);
    const names = inWords(tools.map(({ name }) => name));
    // An explicit page is shared. Otherwise try the output's own tool, then the project's bundler.
    const scoped = said === undefined ? tools.filter(extension => pageOutputs(extension).length) : [];
    const owners = scoped.filter(extension => pageOutputs(extension).includes(output));
    const named = owners.length === 1 ? owners[0] : tools.find(({ name }) => name === said);
    // A shared integration can find several configs. Bind the chosen name once for both build and serve.
    const detect = candidates => candidates.flatMap(({ name, integration: { tool } }) => {
        const matches = [tool.owns({ project })].flat().filter(Boolean);
        if (!matches.length && named) matches.push(name);
        return matches.map(found => {
            const selected = typeof found === 'string' ? found : name;
            const bind = run => options => run({ ...options, name: selected });
            return { name: selected, build: bind(tool.build), serve: tool.serve && bind(tool.serve) };
        });
    });
    const own = detect(named ? [named] : owners.length ? owners : tools.filter(tool => !scoped.includes(tool)));
    // A project with no configured bundler can still share one static page across several outputs.
    if (!own.length) own.push(...detect(scoped));
    if (said !== undefined) {
        const found = own.find(({ name }) => name === said);
        if (found) return found;
        if (!named) stop(`page: ${JSON.stringify(said)} in crossbind.config.js is no tool that makes a page, as ${names}, and no command, as ['node', 'build.mjs'].`);
    }
    if (own.length === 1) return own[0];
    return stop(own.length ? `this project has the configs of ${inWords(own.map(({ name }) => name))}, and one of them makes its page: page: '${own[0].name}' in crossbind.config.js says which.`
        : `this project has no config of a tool that makes its page, as ${names}: page: ['node', 'build.mjs'] in crossbind.config.js is the command that does.`);
}

// A command as a script of package.json has it: the project's own commands come first.
const parentsOf = (dir) => (path.dirname(dir) === dir ? [dir] : [dir, ...parentsOf(path.dirname(dir))]);
const ownBin = (project) => parentsOf(project.root).map((dir) => path.join(dir, 'node_modules/.bin')).filter((dir) => fs.existsSync(dir));
export function start(project, argv, { env = {}, stdio = 'inherit' } = {}) {
    if (!Array.isArray(argv) || typeof argv[0] !== 'string' || !argv[0] || !argv.every(word => typeof word === 'string' || Number.isFinite(word))) {
        stop('a command needs a program and its arguments.');
    }
    const [command, ...args] = argv.map(String);
    const { child, ended: own, close } = startProgram(command, args, { cwd: project.root, stdio, env: { ...process.env, ...env, PATH: [...ownBin(project), process.env.PATH].join(path.delimiter) } });
    const ended = own.catch((error) => { throw error.code === 'ENOENT' ? new Error(`crossbind: there is no ${command} here: add the package that brings it to the project.`) : error; });
    ended.catch(() => {});
    return { child, ended, close };
}

// What the tool's plugin is told of the page it makes, and where it says the page is. The page has its platform in its code, or
// reads it as it runs, where one page is for several. The project's own config of the tool knows it by the same name.
export function askedOf({ project, paths }, tool, { glue = null, target = null, output = null, hasHost = false, platform = null, platformFrom = null, replaced = {}, dir = null }, record = null) {
    if (platformFrom && !/^globalThis(\.[\w$]+)+$/.test(platformFrom)) stop(`platformFrom ${JSON.stringify(platformFrom)} is no global the page reads its platform from, as globalThis.acmePlatform is.`);
    const code = platform ? JSON.stringify(platform) : platformFrom ?? 'undefined';
    return { CROSSBIND_PLATFORM: platform ?? undefined, CROSSBIND_PAGE: JSON.stringify({ glue, target, output, hasHost, platform: code, replaced, dir, record, tool: tool.name, project: project.root, outDir: paths.output }) };
}

// Where a run of the tool wrote the page. One that could not write it to `dir` is copied there. Its plugin said that folder, and the
// core looked at it, before the tool wrote.
export function pageOf({ record, dir, tool, onWritten = () => {} }) {
    if (!fs.existsSync(record)) stop(`${tool.name} ended well and wrote no page with crossbind() in it: add crossbind() to its plugins.`);
    const { dir: made } = JSON.parse(fs.readFileSync(record, 'utf8'));
    if (path.resolve(made) === path.resolve(dir)) return dir;
    onWritten(made);
    fs.cpSync(made, dir, { recursive: true, verbatimSymlinks: true, mode: fs.constants.COPYFILE_FICLONE });
    return dir;
}

// A page, whole, in a folder of its own.
export async function buildPage(context, { name, words = [], onWritten, ...asked }) {
    const { project, paths, config } = context;
    const tool = toolOf(project, projectOf(config).config.page, asked.output);
    if (!name || name === '.' || name === '..' || /[\\/:]/.test(name)) stop('invalid page folder name.');
    const work = `${paths.build}/page/${name}`;
    fs.rmSync(work, { recursive: true, force: true });
    const [dir, record] = [`${work}/files`, `${work}/made.json`];
    fs.mkdirSync(dir, { recursive: true });
    const argv = [...tool.build({ project }), ...words];
    const { child, ended } = start(project, argv, { env: askedOf(context, tool, { ...asked, dir }, record) });
    const code = await ended;
    if (code !== 0) stop(`the page did not build: ${tool.name} ended with ${child.signalCode ?? code}.`);
    return pageOf({ record, dir, tool, onWritten });
}

export async function pageAsked({ output, jobs, config, platform }) {
    const asked = { name: output.name + '-' + platform, platform, output: output.name };
    if (!output.page.glue) return asked;
    const { target: { arch, platform: native, runtime } } = jobs[0];
    asked.target = { arch, platform: native, runtime };
    asked.glue = path.resolve(output.extension.root, output.page.glue);
    // During the host transition the app's page runtime is still shipped as ES modules.
    if (output.extension.host) {
        asked.hasHost = true;
        const { bundle } = await output.extension.host();
        const file = path.join(config.paths.build, 'page', asked.name + '.js');
        await bundle(asked.glue, file);
        asked.glue = file;
    }
    return asked;
}

export function assertPage(words, plans) {
    if (words?.length && !plans.some(plan => plan.output?.page)) stop('no page takes the arguments after --.');
}

export function pagesFor(words) {
    const pages = new Map();
    return async plans => {
        for (const plan of plans.filter(one => one.output.page)) {
            const { config, platform, output } = plan;
            const key = output.name + '-' + platform;
            if (!pages.has(key)) {
                const project = { root: config.paths.project, workspace: config.paths.base, name: config.general.name };
                const asked = await pageAsked(plan);
                pages.set(key, await buildPage({ config, project, paths: config.paths }, { ...asked, words }));
            }
            plan.page = pages.get(key);
        }
    };
}
