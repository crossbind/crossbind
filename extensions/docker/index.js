import os from 'node:os';

export const security = ['--cap-drop', 'ALL', '--security-opt', 'no-new-privileges=true'];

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

export default (options = {}) => ({
    name: 'docker', contract: 13, root: import.meta.dirname, options,
    runner: Object.assign(step => ['docker', 'run', '--rm', ...container(step), ...command(step, step.image)], {
        execution: 'DOCKER_RUN', isDefault: true,
    }),
});
