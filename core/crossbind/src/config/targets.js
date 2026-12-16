// The current build matrix in the project's words. This translation goes when the
// platforms and outputs describe their own targets.
import { outputsOf, outputFor } from './outputs.js';
import { parseArgs } from 'node:util';
import { TARGETS } from '../utils/targets.js';
import hostPlatform from '../utils/hostPlatform.js';
import { buildPlatform } from './platformNames.js';
import { publicPlatform, platformFor } from './platforms.js';

export { buildPlatform, publicPlatform };
const binaries = { native: 'executable', wasi: 'wasi-cli', http: 'wasi-http' };
export const resolvePlatform = (name) => (name === 'host' ? publicPlatform(hostPlatform()) : name);

export function targetOf(target, config) {
    const { runtimeEnv, runtime: threading, buildType } = target;
    const platform = publicPlatform(target.platform);
    const { arch, machine } = platformFor(config, target);
    const output = runtimeEnv === 'node' && platform !== 'wasm' ? 'node-addon' : binaries[runtimeEnv] ?? runtimeEnv;
    return { platform, arch, threading, output: target.output ?? output, buildType, machine };
}

export const matrix = TARGETS.flatMap((target) => {
    const job = { ...targetOf(target), target };
    if (job.output) return [job];
    return ['react-native-module', 'react-native'].map((output) => ({ ...job, output }));
});

// Preserve the order and the old runtime names for the integrations still using them.
export function jobsFor(extensions) {
    if (!Array.isArray(extensions)) return matrix;
    let jobs = matrix;
    for (const extension of extensions) {
        if (!extension?.platform) continue;
        const { name, platform: spec } = extension;
        const arches = Object.keys(spec.machines ?? {});
        const modes = spec.threading ?? ['mt'];
        if (!/^[a-z0-9][a-z0-9-]*$/.test(name) || !arches.length || arches.some(arch => !/^[\w-]+$/.test(arch))
            || !Array.isArray(modes) || !modes.length || modes.some(mode => !['st', 'mt'].includes(mode))) {
            throw new Error('crossbind: ' + name + ' needs valid platform, machine and threading names.');
        }
        const known = jobs.filter(job => job.platform === name);
        jobs = jobs.filter(job => job.platform !== name);
        for (const arch of arches) for (const runtime of modes) for (const buildType of ['release', 'debug']) {
            const supported = known.filter(job => job.arch === arch && job.threading === runtime && job.buildType === buildType);
            const targets = supported.length ? supported : [{ target: { platform: buildPlatform(name), arch, runtime, buildType } }];
            for (const job of targets) {
                const { machine } = platformFor({ extensions }, job.target);
                jobs.push({ platform: name, arch, threading: runtime, buildType, ...job, machine });
            }
        }
    }
    const outputs = outputsOf(extensions);
    const machines = new Map();
    const selected = [];
    for (const job of jobs) {
        const key = [job.platform, job.arch, job.threading, job.buildType].join('/');
        if (!machines.has(key)) machines.set(key, { job, made: new Set() });
        if (outputs.has(job.output) ? outputFor(outputs, job) : ['app', 'react-native', 'react-native-module'].includes(job.output)) {
            // Keep the archive slot ahead of the app host for Metro, but give each output its own runtime.
            selected.push(!job.target.runtimeEnv && outputs.has(job.output)
                ? { ...job, target: { ...job.target, output: job.output, runtimeEnv: job.output } } : job);
            machines.get(key).made.add(job.output);
        }
    }
    for (const { job, made } of machines.values()) {
        for (const output of outputs.keys()) {
            if (made.has(output) || !outputFor(outputs, { ...job, output })) continue;
            const target = { ...job.target, output, runtimeEnv: output };
            selected.push({ ...job, output, target });
            made.add(output);
        }
        if (!made.size) selected.push({ ...job, output: undefined, target: { ...job.target, runtimeEnv: undefined } });
    }
    return selected;
}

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
