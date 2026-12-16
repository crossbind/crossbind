import { outputsOf, outputFor } from './outputs.js';
import { parseArgs } from 'node:util';
import hostPlatform from '../utils/hostPlatform.js';
import { buildPlatform } from './platformNames.js';
import { publicPlatform, platformFor, platforms } from './platforms.js';

export { buildPlatform, publicPlatform };
const binaries = new Map([['native', 'executable'], ['wasi', 'wasi-cli'], ['http', 'wasi-http']]);
const runtimes = new Map([...binaries].map(([runtime, output]) => [output, runtime]));
runtimes.set('node-addon', 'node');
export const resolvePlatform = (name) => (name === 'host' ? publicPlatform(hostPlatform()) : name);

export function targetOf(target, config) {
    const { runtimeEnv, runtime: threading, buildType } = target;
    const platform = publicPlatform(target.platform);
    const { arch, machine } = platformFor(config, target);
    const output = runtimeEnv === 'node' && platform !== 'wasm' ? 'node-addon' : binaries.get(runtimeEnv) ?? runtimeEnv;
    return { platform, arch, threading, output: target.output ?? output, buildType, machine };
}

// Archive paths already in use by the native toolchains.
function archiveArch(platform, arch) {
    if (platform === 'android') return { arm64: 'arm64-v8a', x64: 'x86_64' }[arch] ?? arch;
    if (platform === 'ios') return { device: 'iphoneos', simulator: 'iphonesimulator' }[arch] ?? arch;
    return arch;
}

function* machinesOf(extensions) {
    const installed = new Map(platforms);
    for (const extension of extensions) {
        if (extension.platform) installed.set(extension.name, extension);
    }
    for (const [platform, { platform: spec }] of installed) {
        const arches = Object.keys(spec.machines ?? {});
        const modes = spec.threading ?? ['mt'];
        if (!/^[a-z0-9][a-z0-9-]*$/.test(platform) || !arches.length || arches.some(arch => !/^[\w-]+$/.test(arch))
            || !Array.isArray(modes) || !modes.length || modes.some(mode => !['st', 'mt'].includes(mode))) {
            throw new Error('crossbind: ' + platform + ' needs valid platform, machine and threading names.');
        }
        for (const arch of arches) {
            const { machine } = platformFor({ extensions }, { platform, arch });
            for (const threading of new Set(modes)) for (const buildType of ['release', 'debug']) {
                yield { platform, arch, machine, threading, buildType };
            }
        }
    }
}

// The page and the host may be configured on different platforms. The CLI can
// select the host before it loads the graph which supplies that output.
function hostChoices(platform) {
    if (['android', 'ios'].includes(platform)) return ['react-native-module', 'react-native', 'app'];
    return ['macos', 'linux', 'windows'].includes(platform) ? ['app'] : [];
}

function jobs(extensions) {
    const outputs = outputsOf(extensions);
    const selected = [];
    for (const job of machinesOf(extensions)) {
        const { platform, arch, threading, buildType } = job;
        const base = { platform: buildPlatform(platform), arch: archiveArch(platform, arch), runtime: threading, buildType };
        let made = false;
        for (const output of new Set([...outputs.keys(), ...hostChoices(platform)])) {
            const request = { ...job, output };
            if (outputs.has(output) && !outputFor(outputs, request)) continue;
            const archive = !outputs.has(output) && output !== 'app';
            const runtimeEnv = runtimes.get(output) ?? output;
            const target = archive ? base : { ...base, runtimeEnv };
            if (outputs.has(output) && !runtimes.has(output) && (binaries.has(output) || (output === 'node' && platform !== 'wasm'))) {
                target.output = output;
            }
            selected.push({ ...request, target });
            made = true;
        }
        if (!made) selected.push({ ...job, output: undefined, target: base });
    }
    return selected;
}

export const matrix = jobs([]);
export const jobsFor = extensions => Array.isArray(extensions) && extensions.length ? jobs(extensions) : matrix;

// Loading state precedes the command's action. Start with the requested graph,
// even when the first platform in the config has different requirements.
export function firstPlatform([command, ...args], env = process.env) {
    if (env.CROSSBIND_PAGE) return JSON.parse(env.CROSSBIND_PAGE).target ? env.CROSSBIND_PLATFORM : 'wasm';
    // An app command passes its choice to the bundler via the environment.
    const app = env.CROSSBIND_APP_PLATFORM || publicPlatform(process.platform);
    const fromApp = env.CROSSBIND_APP_BUILD === '1' || env.CROSSBIND_APP_PLATFORM ? app : undefined;
    // Native build tools and their workers run scripts without crossbind's command line.
    const inherited = fromApp ?? (env.CROSSBIND_PLATFORM || undefined);
    if (!['app', 'build', 'licenses', 'add', 'remote', 'upload', 'release', 'store'].includes(command)) return inherited?.split(',')[0].trim();
    const { values } = parseArgs({ args, strict: false, options: { platform: { type: 'string', short: 'p', multiple: true } } });
    if (command === 'app') return values.platform?.at(-1) ?? app;
    return (values.platform?.[0] ?? inherited)?.split(',')[0].trim();
}
