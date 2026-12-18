import { where, parameters } from '../run/step.js';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { DOCKER_BASE } from './replaceBasePathForDocker.js';
import { imageRoleFor } from './pullDockerImage.js';

export const runnerOf = where;

// A path a container reports, as this machine sees it. paths.base and a run's own mounts are the only ways in, so
// mapping their prefixes back is exact.
export function hostPathOf(config, containerPath, mounts = []) {
    const base = config?.paths?.base;
    const pairs = [...mounts.map(({ host, container }) => [container, host]), ...(base ? [[DOCKER_BASE, base]] : [])];
    const hit = pairs.find(([from]) => containerPath === from || containerPath.startsWith(`${from}/`));
    return hit ? path.join(hit[1], containerPath.slice(hit[0].length)) : containerPath;
}

// Tools and the target's own build share a runner and mounts.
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

    return spawnSync(...parameters(config, target, { argv, env, cwd, mounts, outputs: outputs(), tools: tools(imageRoleFor(target)) }, spawn));
}
