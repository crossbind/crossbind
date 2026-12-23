import path from 'node:path';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { imageFor, platformFor, platforms, publicPlatform } from '../config/platforms.js';
import { runnerCommand, execution } from './runner.js';
import { baseMount, referencedPaths, REMOTE_EXCLUDE_RULES } from '../utils/remoteRunner.js';
import { getDockerImage, imageArchitecture, imageRoleFor } from '../utils/pullDockerImage.js';
import { toolRef } from '../utils/toolImages.js';
import { containerPaths, DOCKER_BASE, isUnderBase } from '../utils/replaceBasePathForDocker.js';
import { packagesOf } from '../config/packages.js';

function selected(config, target) {
    if (!target?.platform) return undefined;
    const name = publicPlatform(target.platform);
    const extension = config.extensions?.find(item => item.name === name) ?? platforms.get(name);
    return platformFor(config, { ...target, arch: target.arch ?? Object.keys(extension?.platform?.machines ?? {})[0] });
}

export function where(config, target) {
    return execution(config, selected(config, target)?.spec);
}

const external = new WeakMap();
function outside(config) {
    const cached = external.get(config);
    if (cached && cached.roots === config.outputRoots) return cached.mounts;
    const seen = new Set();
    const visit = root => {
        if (!root || isUnderBase(root, config.paths.base) || seen.has(root)) return;
        if (!fs.existsSync(root)) return;
        const packages = packagesOf(root);
        if (!packages.size) seen.add(root);
        for (const [dir, manifest] of packages) {
            if (!isUnderBase(dir, config.paths.base) && manifest.name !== 'crossbind') seen.add(dir);
        }
    };
    if (config.paths.cli) visit(path.join(config.paths.cli, 'assets'));
    for (const extension of config.extensions ?? []) visit(extension.root);
    for (const root of config.outputRoots ?? []) {
        if (root && !isUnderBase(root, config.paths.base)) seen.add(root);
    }
    // While compiling a dependency its own package is no longer in allDependencies.
    visit(config.library?.root);
    for (const dep of config.allDependencies ?? []) {
        visit(dep.library?.root);
        visit(dep.paths?.project);
    }
    const mounts = [...seen].sort().map(host => ({
        host, container: '/tmp/crossbind/packages/' + createHash('sha256').update(host).digest('hex').slice(0, 16),
        isReadOnly: true, inputRoots: ['.'], outputRoots: [],
    }));
    external.set(config, { roots: config.outputRoots, mounts });
    return mounts;
}

const mountPoint = ({ host, container }) => container
    ?? '/tmp/crossbind/mounts/' + createHash('sha256').update(host).digest('hex').slice(0, 16) + '/' + path.basename(host);

// Where a step's container sees a folder of this machine: below the project's base, or in a package or a folder of the
// step's own mounted apart.
export function containerPath(config, dir, mounts = []) {
    if (!config.paths.base) return dir;
    return containerPaths([
        { host: config.paths.base, container: DOCKER_BASE }, ...outside(config), ...mounts.map(mount => ({ host: mount.host, container: mountPoint(mount) })),
    ])(dir);
}

// All steps of a build see the same folders. CMake can name one only at configuration time.
export function parameters(config, target, {
    argv, env, cwd, image: requestedImage, architecture: requestedArchitecture, tools = [], mounts = [], outputs = [], hasNetwork = true, isHeavy = false, secrets = [], source = false, cache,
}, options) {
    const { base } = config.paths;
    const info = selected(config, target);
    const role = imageRoleFor(target);
    const architecture = requestedArchitecture ?? imageArchitecture(role);
    const image = requestedImage ?? (info?.spec.image ? imageFor(config, { ...target, arch: info.arch }) : getDockerImage(role, architecture));
    const roots = source ? [] : [baseMount(config, { extraInputs: referencedPaths(base, [...argv, ...Object.values(env)]), extraOutputs: outputs })];
    const others = source ? [] : outside(config);
    const extra = mounts.map(({ host, container, inputs, outputs: writes, isReadOnly, temporary }) => ({
        host, container: mountPoint({ host, container }),
        isReadOnly, ...(temporary && { temporary }), inputRoots: inputs ?? ['.'], outputRoots: isReadOnly ? [] : writes ?? ['.'],
    }));
    const folders = [...roots, ...others, ...extra];
    const map = containerPaths(folders);
    const step = {
        role, architecture, image, cwd: map(cwd), argv: argv.map(map),
        env: Object.fromEntries(Object.entries(env).map(([key, value]) => [key, map(String(value))])),
        workspace: base, mounts: folders,
        tools: tools.map(({ name, pin, root, bins }) => Object.defineProperty({ name, image: toolRef(pin), root, bins }, 'pin', { value: pin })),
        ...(source && { sourceRoot: source }), ...(cache && { cache }), secrets, hasNetwork, isHeavy, rules: REMOTE_EXCLUDE_RULES,
    };
    const { command: [file, ...args], env: environment } = runnerCommand(config, step);
    return [file, args, { ...options, env: environment }];
}
