// The current build matrix in the project's words. This translation goes when the
// platforms and outputs describe their own targets.
import { parseArgs } from 'node:util';
import { TARGETS } from '../utils/targets.js';
import hostPlatform from '../utils/hostPlatform.js';

const systems = { darwin: 'macos', win32: 'windows' };
const machines = { iphoneos: 'device', iphonesimulator: 'simulator', 'arm64-v8a': 'arm64', x86_64: 'x64' };
const binaries = { native: 'executable', wasi: 'wasi-cli', http: 'wasi-http' };
export const publicPlatform = (name) => systems[name] ?? name;
export const buildPlatform = (name) => ({ macos: 'darwin', windows: 'win32' }[name] ?? name);
export const resolvePlatform = (name) => (name === 'host' ? publicPlatform(hostPlatform()) : name);

function machineOf(platform, arch, sdk) {
    const cpu = arch === 'x64' ? 'x86_64' : ['wasm32', 'wasm64'].includes(arch) ? arch : 'aarch64';
    const details = {
        wasm: { os: 'emscripten' },
        wasi: { version: '0.3' },
        ios: { vendor: 'apple', sdk, version: '15.1', ...(arch === 'simulator' && { variant: arch }) },
        macos: { vendor: 'apple', sdk: 'macosx', version: '11.0' },
        android: { version: '33' },
        linux: { variant: 'gnu' },
        linuxmusl: { os: 'linux', variant: 'musl' },
        windows: { variant: 'gnu' },
    };
    return { name: `${platform}-${arch}`, cpu, os: platform, ...details[platform] };
}

export function targetOf(target) {
    const { runtimeEnv, runtime: threading, buildType } = target;
    const platform = publicPlatform(target.platform);
    const arch = machines[target.arch] ?? target.arch;
    const output = runtimeEnv === 'node' && platform !== 'wasm' ? 'node-addon' : binaries[runtimeEnv] ?? runtimeEnv;
    return { platform, arch, threading, output, buildType, machine: machineOf(platform, arch, target.arch) };
}

export const matrix = TARGETS.flatMap((target) => {
    const job = { ...targetOf(target), target };
    if (job.output) return [job];
    return ['react-native-module', 'react-native'].map((output) => ({ ...job, output }));
});

// Loading state precedes the command's action. Start with the requested graph,
// even when the first platform in the config has different requirements.
export function firstPlatform([command, ...args], env = process.env) {
    // An app command passes its choice to the bundler via the environment.
    const app = env.CROSSBIND_APP_PLATFORM || publicPlatform(process.platform);
    const fromApp = env.CROSSBIND_APP_BUILD === '1' || env.CROSSBIND_APP_PLATFORM ? app : undefined;
    if (!['app', 'build', 'licenses', 'add'].includes(command)) return fromApp;
    const { values } = parseArgs({ args, strict: false, options: { platform: { type: 'string', short: 'p', multiple: true } } });
    if (command === 'app') return values.platform?.at(-1) ?? app;
    return (values.platform?.[0] ?? fromApp ?? (env.CROSSBIND_PLATFORM || undefined))?.split(',')[0].trim();
}
