import path from 'node:path';
import { createHash } from 'node:crypto';
import fs from 'node:fs';
import { imageFor, platformFor, platforms, publicPlatform } from '../config/platforms.js';
import { runnerCommand, execution } from './runner.js';
import { baseMount, referencedPaths, REMOTE_EXCLUDE_RULES } from '../utils/remoteRunner.js';
import { getDockerImage, imageRoleFor, pullImage } from '../utils/pullDockerImage.js';
import { toolsRunArgs, toolRef } from '../utils/toolImages.js';
import replaceBase, { isUnderBase } from '../utils/replaceBasePathForDocker.js';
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
    if (external.has(config)) return external.get(config);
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
    for (const dep of config.allDependencies ?? []) {
        visit(dep.library?.root);
        visit(dep.paths?.project);
    }
    const mounts = [...seen].sort().map(host => ({
        host, container: '/tmp/crossbind/packages/' + createHash('sha256').update(host).digest('hex').slice(0, 16),
        isReadOnly: true, inputRoots: ['.'], outputRoots: [],
    }));
    external.set(config, mounts);
    return mounts;
}

// All steps of a build see the same folders. CMake can name one only at configuration time.
export function parameters(config, target, {
    argv, env, cwd, tools = [], mounts = [], outputs = [], hasNetwork = true, isHeavy = false, secrets = [], source = false,
}, options) {
    const { base } = config.paths;
    const info = selected(config, target);
    const role = imageRoleFor(target);
    const architecture = target?.platform === 'android' ? 'linux/amd64' : undefined;
    const image = info?.spec.image ? imageFor(config, { ...target, arch: info.arch }) : getDockerImage(role, architecture);
    const runner = execution(config);
    const docker = runner === 'DOCKER_RUN' || runner === 'DOCKER_EXEC';
    if (docker) pullImage(image);
    const root = source ? { host: base, container: '/tmp/crossbind/live', inputRoots: [], outputRoots: [] }
        : baseMount(config, { extraInputs: referencedPaths(base, [...argv, ...Object.values(env)]), extraOutputs: outputs });
    const others = source ? [] : outside(config);
    const ordered = [...others].sort((a, b) => b.host.length - a.host.length);
    const map = word => ordered.reduce((text, { host, container }) => text.replaceAll(host, container), replaceBase(word, base));
    const step = {
        role, architecture, image, cwd: map(cwd), argv: argv.map(map),
        env: Object.fromEntries(Object.entries(env).map(([key, value]) => [key, map(String(value))])),
        mounts: [root, ...others, ...mounts.map(mount => ({ inputRoots: [], outputRoots: [], ...mount }))],
        tools: tools.map(({ name, pin, root, bins }) => ({ name, image: toolRef(pin), root, bins })),
        toolArgs: docker ? toolsRunArgs(tools, image) : [], secrets, hasNetwork, isHeavy, rules: REMOTE_EXCLUDE_RULES,
    };
    const { command: [file, ...args], env: environment } = runnerCommand(config, step);
    return [file, args, { ...options, env: environment }];
}
