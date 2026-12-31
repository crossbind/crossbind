import { outputsOf, outputFor } from './outputs.js';
import { parseArgs } from 'node:util';
import hostPlatform from '../utils/hostPlatform.js';
import { buildPlatform } from './platformNames.js';
import { publicPlatform, platformFor, platforms } from './platforms.js';

export { buildPlatform, publicPlatform };
export const resolvePlatform = (name) => (name === 'host' ? publicPlatform(hostPlatform()) : name);

export function targetOf(target, config) {
    const { output, runtime: threading, buildType } = target;
    const platform = publicPlatform(target.platform);
    const { arch, machine } = platformFor(config, target);
    return { platform, arch, threading, output, buildType, machine };
}

function* machinesOf(extensions, byPlatform) {
    const installed = new Map(platforms);
    for (const extension of extensions) {
        if (extension.platform) installed.set(extension.name, extension);
    }
    for (const [name, list] of byPlatform ?? []) {
        const provider = list.find(item => item.name === name && item.platform) ?? platforms.get(name);
        if (provider) installed.set(name, provider);
    }
    for (const [platform, { platform: spec }] of installed) {
        const arches = Object.keys(spec.machines ?? {});
        const modes = spec.threading ?? ['mt'];
        if (!/^[a-z0-9][a-z0-9-]*$/.test(platform) || !arches.length || arches.some(arch => !/^[\w-]+$/.test(arch))
            || !Array.isArray(modes) || !modes.length || modes.some(mode => !['st', 'mt'].includes(mode))) {
            throw new Error('crossbind: ' + platform + ' needs valid platform, machine and threading names.');
        }
        const archives = new Set();
        for (const arch of arches) {
            const { machine } = platformFor({ extensions: byPlatform?.get(platform) ?? extensions }, { platform, arch });
            // Both the public machine name and its archive name must resolve to this machine alone.
            const file = machine.archInFiles ?? arch;
            if (typeof file !== 'string' || !/^[\w-]+$/.test(file) || archives.has(file)
                || (file !== arch && Object.hasOwn(spec.machines, file))) {
                throw new Error('crossbind: ' + platform + ' needs a valid, unique archive name for ' + arch + '.');
            }
            archives.add(file);
            for (const threading of new Set(modes)) for (const buildType of ['release', 'debug']) {
                yield { platform, arch, machine, threading, buildType };
            }
        }
    }
}

// A machine only an explicit arch builds: always, or as its platform says for the output, undefined for a library's own package.
export const isOptional = ({ machine, ...target }) => Boolean(typeof machine.optIn === 'function' ? machine.optIn(target) : machine.optIn);

function jobs(extensions, byPlatform) {
    const defaults = outputsOf(extensions);
    const catalogs = new Map();
    for (const [name, list] of byPlatform ?? []) catalogs.set(name, outputsOf(list));
    const selected = [];
    for (const job of machinesOf(extensions, byPlatform)) {
        const { platform, arch, threading, buildType } = job;
        const base = { platform: buildPlatform(platform), arch: job.machine.archInFiles ?? arch, runtime: threading, buildType };
        const matches = [];
        let archiveOnly = true;
        const outputs = catalogs.get(platform) ?? defaults;
        for (const output of outputs.keys()) {
            const request = { ...job, output };
            const spec = outputFor(outputs, request);
            if (!spec) continue;
            // Keep optional machines discoverable. A single output can narrow its own defaults, or with false build every machine.
            if (spec.optIn !== false && (isOptional(request) || spec.optIn?.(request))) request.optIn = true;
            const target = { ...base, output };
            // The native host links the project and the bridge as archives in the same build.
            if (spec.extension.host) Object.assign(target, { libType: 'static', host: spec.extension.name });
            matches.push({ ...request, target });
            if (!spec.product) archiveOnly = false;
        }
        // A machine with only product outputs still has an archive for a project to link.
        if (archiveOnly) {
            selected.push({ ...job, output: undefined, target: base });
        }
        selected.push(...matches);
    }
    return selected;
}

export const matrix = jobs([]);

// The shipped binding selects the default page output. Its name and machine
// still resolve through the project's providers when the page is built.
const shipped = outputsOf();
export const web = matrix.find(job => job.output && outputFor(shipped, job)?.binding?.forPage);
export const isWebTarget = target => target.platform === web.target.platform;
export const jobsFor = (extensions = [], byPlatform) => extensions.length || byPlatform?.size ? jobs(extensions, byPlatform) : matrix;

// The platform of the page a bundler makes: a browser's, unless the core has it make an app's.
export const pagePlatform = (env = process.env) => (env.CROSSBIND_PAGE && JSON.parse(env.CROSSBIND_PAGE).target ? env.CROSSBIND_PLATFORM : web.platform);

// Loading the project precedes the command's action. Start with the requested graph,
// even when the first platform in the config has different requirements.
export function firstPlatform([command, ...args], env = process.env) {
    if (env.CROSSBIND_PAGE) return pagePlatform(env);
    // An app command passes its choice to the bundler via the environment.
    const app = env.CROSSBIND_APP_PLATFORM || publicPlatform(process.platform);
    const fromApp = env.CROSSBIND_APP_BUILD === '1' || env.CROSSBIND_APP_PLATFORM ? app : undefined;
    // Native build tools and their workers run scripts without crossbind's command line.
    const inherited = fromApp ?? (env.CROSSBIND_PLATFORM || undefined);
    const group = !['build', 'licenses', 'add', 'upload', 'release', 'store'].includes(command);
    if (group && (!args[0] || args[0].startsWith('-'))) return inherited?.split(',')[0].trim();
    const { values } = parseArgs({ args, strict: false, options: { platform: { type: 'string', short: 'p', multiple: true } } });
    if (group) return values.platform?.at(-1) ?? (args[0] === 'dev' || args[0] === 'build' ? app : inherited?.split(',')[0].trim());
    return (values.platform?.[0] ?? inherited)?.split(',')[0].trim();
}
