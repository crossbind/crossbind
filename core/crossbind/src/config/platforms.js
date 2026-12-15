import { codeOf } from './packages.js';
import { getDockerImage, resolveRef } from '../utils/pullDockerImage.js';
import { execFileSync } from 'node:child_process';
import android from '@crossbind/extension-android';
import ios from '@crossbind/extension-ios';
import linux from '@crossbind/extension-linux';
import linuxmusl from '@crossbind/extension-linuxmusl';
import macos from '@crossbind/extension-macos';
import wasi from '@crossbind/extension-wasi';
import wasm from '@crossbind/extension-wasm';
import windows from '@crossbind/extension-windows';

export const platforms = new Map([android, ios, linux, linuxmusl, macos, wasi, wasm, windows].map(factory => {
    const extension = factory();
    return [extension.name, extension];
}));

// The old spelling lasts as long as the steps that still use it.
export const publicPlatform = name => ({ darwin: 'macos', win32: 'windows' }[name] ?? name);
export const publicArch = arch => ({ iphoneos: 'device', iphonesimulator: 'simulator', 'arm64-v8a': 'arm64', x86_64: 'x64' }[arch] ?? arch);
const hostCpu = process.arch === 'x64' ? 'x86_64' : 'aarch64';
const pin = /^[^\s@]+@sha256:[a-f0-9]{64}$/;

export function platformFor(config, target) {
    const name = publicPlatform(target.platform);
    const extension = config?.extensions?.find(item => item.name === name) ?? platforms.get(name);
    const spec = extension?.platform;
    if (!spec || typeof spec.toolchain !== 'function' || Boolean(spec.host) === Boolean(spec.image)
        || (spec.image && !pin.test(spec.image))) {
        throw new Error('crossbind: ' + name + ' needs a platform with machines, a toolchain and either a host or a pinned image.');
    }
    const arch = Object.hasOwn(spec.machines ?? {}, target.arch) ? target.arch : publicArch(target.arch);
    const facts = spec.machines?.[arch];
    if (!facts?.cpu || !facts.os) throw new Error('crossbind: ' + name + ' needs a machine with cpu and os for ' + arch + '.');
    const machine = { ...facts, name: (spec.nameInFiles ?? name) + '-' + arch };
    return { name, arch, machine, spec, extension };
}

export function localTools(config, spec) {
    return Boolean(spec.host) || (process.env.CROSSBIND_RUNNER || config?.system?.RUNNER)?.toLowerCase() === 'local';
}

export function toolchainFor(config, target) {
    const { name, arch, machine, spec, extension } = platformFor(config, target);
    const settings = Object.fromEntries(Object.keys(extension.settings ?? {}).map(key =>
        [key, process.env['CROSSBIND_' + key] ?? config.system?.[key]]));
    const tools = spec.toolchain({
        platform: name, arch, machine, threading: target.runtime, buildType: target.buildType,
        isLocal: localTools(config, spec), hostCpu, settings,
    });
    if (!tools?.buildEnv?.CC || !tools.buildEnv.CXX) throw new Error('crossbind: ' + name + ' needs CC and CXX in toolchain.buildEnv.');
    return { compileFlags: [], linkFlags: [], cmake: {}, ...tools };
}

const versions = new Map();
function version(program, search) {
    const key = JSON.stringify([program, search]);
    if (!versions.has(key)) versions.set(key, execFileSync(program, ['--version'], {
        encoding: 'utf8', env: { ...process.env, PATH: search }, stdio: ['ignore', 'pipe', 'pipe'],
    }).trim());
    return versions.get(key);
}

export function compilerKey(config, target, read = version) {
    const { spec, extension } = platformFor(config, target);
    const tools = toolchainFor(config, target);
    const { CC, CXX, PATH = process.env.PATH } = tools.buildEnv;
    const compiler = localTools(config, spec) ? [read(CC, PATH), read(CXX, PATH)] : imageFor(config, target);
    return JSON.stringify([compiler, tools, codeOf(extension)]);
}

export function imageFor(config, target) {
    const { spec } = platformFor(config, target);
    if (!spec.image) return undefined;
    if (target.platform === 'android' && target.runtimeEnv === 'app' && spec === platforms.get('android').platform) {
        return getDockerImage('android-app', 'linux/amd64');
    }
    const name = spec.image.split('@')[0].split('/').pop();
    return resolveRef(name, spec.image);
}

export const wasiStubs = platforms.get('wasi').root + '/native/stubs.c';
