import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe } from './doctor.js';
import { pullImage } from './pull.js';
import { toolsRunArgs } from './tools.js';
export { pullImage, describe };
export { toolImage, toolsRunArgs, copyToolFolder } from './tools.js';

export const security = Object.freeze(['--cap-drop', 'ALL', '--security-opt', 'no-new-privileges=true']);

function user() {
    const { uid, gid } = os.userInfo();
    return ['--user', uid === -1 ? '0:0' : `${uid}:${gid}`];
}

export function container({ mounts, architecture, hasNetwork, toolArgs = [] }) {
    return [
        ...security,
        ...mounts.flatMap(({ host, container: dir, isReadOnly }) => ['-v', host + ':' + dir + (isReadOnly ? ':ro' : '')]),
        ...(architecture ? ['--platform', architecture] : []), ...toolArgs, ...(hasNetwork ? [] : ['--network', 'none']),
    ];
}

export function command({ cwd, env, secrets = [], argv }, image) {
    return [
        ...user(), '--workdir', cwd,
        ...Object.entries(env).flatMap(([key, value]) => ['-e', key + '=' + value]),
        ...secrets.flatMap(key => ['-e', key]), image, ...argv,
    ];
}

const SCCACHE_IN_IMAGE = 'command -v sccache >/dev/null || { echo "crossbind: CROSSBIND_SCCACHE needs toolchain images that carry sccache, '
    + 'image family 1.0.21 or later." >&2; exit 1; }; ';

function cached(step, persistent) {
    const { dir, keys } = step.cache;
    const env = { ...step.env };
    const mounts = [...step.mounts];
    if (dir) {
        const relative = path.relative(step.workspace, dir);
        if (persistent && (/^\.\.(?:[\\/]|$)/.test(relative) || path.isAbsolute(relative))) {
            throw new Error(`crossbind: a docker-exec container reaches the project alone, so SCCACHE_DIR (${dir}) must sit inside ${step.workspace}.`);
        }
        fs.mkdirSync(dir, { recursive: true });
        env.SCCACHE_DIR = persistent ? step.mounts[0].container + '/' + relative.replaceAll('\\', '/') : '/tmp/crossbind/sccache';
        if (!persistent) mounts.push({ host: dir, container: env.SCCACHE_DIR });
    }
    const script = persistent ? 'exec "$0" "$@"' : '"$0" "$@"; status=$?; sccache --stop-server >/dev/null 2>&1; exit $status';
    return { ...step, mounts, env, secrets: [...step.secrets, ...keys], argv: ['sh', '-c', SCCACHE_IN_IMAGE + script, ...step.argv] };
}

export function prepare(input, persistent) {
    const step = input.cache ? cached(input, persistent) : input;
    pullImage(step.image);
    const toolArgs = toolsRunArgs(step.tools ?? [], step.image);
    return { ...step, toolArgs, mounts: persistent && step.sourceRoot ? [step.sourceRoot] : step.mounts };
}

export function invocation(step, args) {
    return step.isHeavy ? [process.execPath, path.join(import.meta.dirname, 'compile.js'), ...args] : ['docker', ...args];
}

export default (options = {}) => ({
    name: 'docker', contract: 13, root: import.meta.dirname, options,
    runner: Object.assign(input => {
        const step = prepare(input, false);
        return invocation(step, ['run', '--rm', ...container(step), ...command(step, step.image)]);
    }, { isDefault: true, previousName: 'DOCKER_RUN', describe, usesDocker: true, supportsSccache: true }),
});
