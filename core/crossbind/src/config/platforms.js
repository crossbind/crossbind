import fs from 'node:fs';
import { isLocalRunner } from '../run/runner.js';
import { codeOf } from './packages.js';
import { getDockerImage, imageArchitecture, imageName, imageRoleFor, resolveRef } from '../utils/pullDockerImage.js';
import { execFileSync } from 'node:child_process';
import { installedPlatforms, publicPlatform } from './platformNames.js';

export { publicPlatform };
export const platforms = installedPlatforms();

const hostCpu = process.arch === 'x64' ? 'x86_64' : 'aarch64';
const pin = /^[^\s@]+@sha256:[a-f0-9]{64}$/;

export function platformSpec(config, target) {
    const name = publicPlatform(target.platform);
    const extension = config?.extensions?.find(item => item.name === name) ?? platforms.get(name);
    const spec = extension?.platform;
    if (!spec || typeof spec.toolchain !== 'function' || Boolean(spec.host) === Boolean(spec.image)
        || (spec.image && !pin.test(spec.image))) {
        throw new Error('crossbind: ' + name + ' needs a platform with machines, a toolchain and either a host or a pinned image.');
    }
    return { name, spec, extension };
}

export function platformFor(config, target) {
    const { name, spec, extension } = platformSpec(config, target);
    // A project can replace a built-in platform, including its SDK and ABI names.
    const arch = Object.hasOwn(spec.machines ?? {}, target.arch) ? target.arch
        : Object.keys(spec.machines ?? {}).find(key => (spec.machines[key]?.archInFiles ?? key) === target.arch) ?? target.arch;
    const facts = spec.machines?.[arch];
    if (!facts?.cpu || !facts.os) throw new Error('crossbind: ' + name + ' needs a machine with cpu and os for ' + arch + '.');
    const machine = { ...facts, name: (spec.nameInFiles ?? name) + '-' + arch };
    return { name, arch, machine, spec, extension };
}

export function localTools(config, spec) {
    return Boolean(spec.host) || isLocalRunner(config?.system);
}

export function platformContext(config, { spec, extension }) {
    const settings = Object.fromEntries(Object.keys(extension.settings ?? {}).map(key =>
        [key, process.env['CROSSBIND_' + key] ?? config?.system?.[key]]));
    return { isLocal: localTools(config, spec), settings };
}

export function toolchainFor(config, target) {
    const { name, arch, machine, spec, extension } = platformFor(config, target);
    const tools = spec.toolchain({
        platform: name, arch, machine, threading: target.runtime, buildType: target.buildType,
        hostCpu, ...platformContext(config, { spec, extension }),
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
    const { name, machine, spec, extension } = platformFor(config, target);
    const tools = toolchainFor(config, target);
    const { CC, CXX, PATH = process.env.PATH } = tools.buildEnv;
    const compiler = localTools(config, spec) ? [read(CC, PATH), read(CXX, PATH)] : imageFor(config, target);
    // A platform can select another SDK or CPU profile without changing the compiler command.
    return JSON.stringify([name, machine, target.runtime, target.buildType, compiler, tools, codeOf(extension, config.paths?.output)]);
}

export function imageFor(config, target) {
    const { spec } = platformFor(config, target);
    if (!spec.image) return undefined;
    const name = imageName(spec.image);
    if (spec === platforms.get(publicPlatform(target.platform))?.platform) {
        const role = imageRoleFor(target);
        if (role !== name) return getDockerImage(role, imageArchitecture(role));
    }
    return resolveRef(name, spec.image);
}

// A toolchain can supply C stubs needed by link checks in CMake and configure.
export function linkProbe(tools, target, work, compile) {
    if (!tools.stubs) return;
    const base = work + '/crossbind-' + publicPlatform(target.platform) + '-stubs';
    const source = base + '.c';
    const object = base + '.o';
    fs.mkdirSync(work, { recursive: true });
    fs.copyFileSync(tools.stubs, source);
    compile(tools.buildEnv.CC, [...tools.cFlags ?? tools.compileFlags, '-c', source, '-o', object]);
    return { object, cmake: '-DCMAKE_EXE_LINKER_FLAGS=' + [...tools.compileFlags, object, ...tools.linkFlags].join(' ') };
}
