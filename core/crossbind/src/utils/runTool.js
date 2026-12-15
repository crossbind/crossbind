import { usesRunner } from '../run/runner.js';
import { where, parameters } from '../run/step.js';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import getOsUserAndGroupId from './getOsUserAndGroupId.js';
import replaceBasePathForDocker, { DOCKER_BASE } from './replaceBasePathForDocker.js';
import pullDockerImage, { getDockerImage, getDockerContainerName, imageRoleFor } from './pullDockerImage.js';
import { DOCKER_RUN_SECURITY_ARGS } from './dockerSecurity.js';
import { HOST_BUILT_PLATFORMS } from './targets.js';
import assertExecContainer from './execContainer.js';
import { remoteExecParams, baseMount } from './remoteRunner.js';
import { toolImage, toolRef, toolsRunArgs } from './toolImages.js';
import { runnerFor } from './selectRunner.js';

// The platform a target's image runs as: Google ships the linux NDK host tools for x86_64 only.
const platformOf = (target) => (target?.platform === 'android' ? 'linux/amd64' : undefined);

// The image a target's tools run in.
export const imageOf = (target) => getDockerImage(imageRoleFor(target), platformOf(target));

// Where a target's tools run. Apple targets link with Xcode, which is in no image, so they stay on this machine, as
// every build under RUNNER=LOCAL does.
export function runnerOf(config, target) {
    if (usesRunner(config)) return where(config, target);
    const { runner } = runnerFor(imageRoleFor(target), config?.system);
    return HOST_BUILT_PLATFORMS.includes(target?.platform) ? 'LOCAL' : runner;
}

// A path a container reports, as this machine sees it. paths.base and a run's own mounts are the only ways in, so
// mapping their prefixes back is exact.
export function hostPathOf(config, containerPath, mounts = []) {
    const base = config?.paths?.base;
    const pairs = [...mounts.map(({ host, container }) => [container, host]), ...(base ? [[DOCKER_BASE, base]] : [])];
    const hit = pairs.find(([from]) => containerPath === from || containerPath.startsWith(`${from}/`));
    return hit ? path.join(hit[1], containerPath.slice(hit[0].length)) : containerPath;
}

// docker exec attaches to a container the user made, which crossbind never makes: one missing a mount stops the run,
// saying how to make it.
function createHint(name, base, mounts, image, toolArgs) {
    return [
        'Create it with:',
        `  docker run -d --name ${name} \\`,
        `    ${DOCKER_RUN_SECURITY_ARGS.join(' ')} \\`,
        `    -v ${base}:${DOCKER_BASE} \\`,
        ...mounts.map(({ host, container }) => `    -v ${host}:${container} \\`),
        ...(toolArgs.length ? [`    ${toolArgs.join(' ')} \\`] : []),
        `    ${image} sleep infinity`,
    ].join('\n');
}

// Runs a tool for a target where the target builds: on this machine, in the target's image with the tool images
// beside it (a container of its own, or the user's under DOCKER_EXEC), or on a remote runner.
// - argv: the command, naming paths under paths.base as this machine sees them.
// - env: all a container gets; local: the working directory and the whole environment on this machine.
// - cwd: the container's working directory.
// - mounts: folders beside paths.base, each with the folders under it a remote runner sends back (outputs).
// - outputs(): the folders under paths.base a remote runner sends back.
// - tools(role): the tool images (buildTools.js's shape) for the role of the target's image.
// - spawn: spawnSync's options.
export default function runTool(config, target, {
    argv, env = {}, local = {}, cwd, mounts = [], outputs = () => [], tools = () => [], spawn = {},
}) {
    const runner = runnerOf(config, target);
    if (runner === 'LOCAL') return spawnSync(argv[0], argv.slice(1), { cwd: local.cwd, env: local.env, ...spawn });

    if (usesRunner(config)) {
        return spawnSync(...parameters(config, target, { argv, env, cwd, mounts, outputs: outputs(), tools: tools(imageRoleFor(target)) }, spawn));
    }
    const { base } = config.paths;
    const role = imageRoleFor(target);
    const platform = platformOf(target);
    const command = [argv[0], ...replaceBasePathForDocker(argv.slice(1), base)];
    const roleTools = tools(role);
    if (runner === 'REMOTE') {
        return spawnSync(...remoteExecParams({
            remote: runnerFor(role, config.system).remote,
            role,
            image: getDockerImage(role, platform),
            mounts: [
                baseMount(config, { extraOutputs: outputs() }),
                ...mounts.map(({ host, container, outputs: outputRoots = [] }) => ({
                    host, container, inputRoots: [], outputRoots,
                })),
            ],
            cwd,
            argv: command,
            env,
            ...(roleTools.length ? { tools: Object.fromEntries(roleTools.map(({ name, pin }) => [name, toolRef(pin)])) } : {}),
        }, spawn));
    }

    const envArgs = Object.entries(env).flatMap(([key, value]) => ['-e', `${key}=${value}`]);

    let runnerArgs;
    if (runner === 'DOCKER_EXEC') {
        const name = getDockerContainerName(base, role);
        const image = getDockerImage(role, platform);
        if (roleTools.length) pullDockerImage(role, platform);
        assertExecContainer({
            name,
            mounts: [
                [DOCKER_BASE, base],
                ...mounts.map(({ host, container }) => [container, host]),
                ...roleTools.map(({ root, pin }) => [root, toolImage(pin, image)]),
            ],
            ...(roleTools.length ? { pathHas: roleTools[0].bins[0] } : {}),
            workdir: cwd,
            hint: createHint(name, base, mounts, image, roleTools.length ? toolsRunArgs(roleTools, image) : []),
            mountNote: `It was made before crossbind mounted this folder there: remove it with \`docker rm -f ${name}\` and create it again.`,
        });
        runnerArgs = ['exec', ...envArgs, '--user', getOsUserAndGroupId(), '--workdir', cwd, name];
    } else {
        pullDockerImage(role, platform);
        runnerArgs = [
            'run',
            '--rm',
            ...(platform ? ['--platform', platform] : []),
            ...DOCKER_RUN_SECURITY_ARGS,
            '-v',
            `${base}:${DOCKER_BASE}`,
            ...mounts.flatMap(({ host, container }) => ['-v', `${host}:${container}`]),
            ...envArgs,
            ...(roleTools.length ? toolsRunArgs(roleTools, getDockerImage(role, platform)) : []),
            '--user',
            getOsUserAndGroupId(),
            '--workdir',
            cwd,
            getDockerImage(role, platform),
        ];
    }

    return spawnSync('docker', [...runnerArgs, ...command], spawn);
}
