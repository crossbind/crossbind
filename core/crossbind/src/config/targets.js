// The current build matrix in the project's words. This translation goes when the
// platforms and outputs describe their own targets.
import { parseArgs } from 'node:util';
import { TARGETS } from '../utils/targets.js';
import hostPlatform from '../utils/hostPlatform.js';

import { publicPlatform, platformFor } from './platforms.js';

export { publicPlatform };
const binaries = { native: 'executable', wasi: 'wasi-cli', http: 'wasi-http' };
export const buildPlatform = (name) => ({ macos: 'darwin', windows: 'win32' }[name] ?? name);
export const resolvePlatform = (name) => (name === 'host' ? publicPlatform(hostPlatform()) : name);

export function targetOf(target, config) {
    const { runtimeEnv, runtime: threading, buildType } = target;
    const platform = publicPlatform(target.platform);
    const { arch, machine } = platformFor(config, target);
    const output = runtimeEnv === 'node' && platform !== 'wasm' ? 'node-addon' : binaries[runtimeEnv] ?? runtimeEnv;
    return { platform, arch, threading, output, buildType, machine };
}

export const matrix = TARGETS.flatMap((target) => {
    const job = { ...targetOf(target), target };
    if (job.output) return [job];
    return ['react-native-module', 'react-native'].map((output) => ({ ...job, output }));
});

// Until outputs contribute their own runsOn predicates, the existing matrix describes
// output support. Libraries can already build on every machine a platform declares.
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
    return jobs;
}

// Loading state precedes the command's action. Start with the requested graph,
// even when the first platform in the config has different requirements.
export function firstPlatform([command, ...args], env = process.env) {
    // An app command passes its choice to the bundler via the environment.
    const app = env.CROSSBIND_APP_PLATFORM || publicPlatform(process.platform);
    const fromApp = env.CROSSBIND_APP_BUILD === '1' || env.CROSSBIND_APP_PLATFORM ? app : undefined;
    if (!['app', 'build', 'licenses', 'add', 'remote'].includes(command)) return fromApp;
    const { values } = parseArgs({ args, strict: false, options: { platform: { type: 'string', short: 'p', multiple: true } } });
    if (command === 'app') return values.platform?.at(-1) ?? app;
    return (values.platform?.[0] ?? fromApp ?? (env.CROSSBIND_PLATFORM || undefined))?.split(',')[0].trim();
}
