export default {
    slug: 'cli/docker',
    title: 'crossbind docker',
    label: 'docker',
    description: 'Manages the long-lived toolchain containers RUNNER=DOCKER_EXEC runs steps in.',
    lede: '`crossbind docker` manages the toolchain containers `RUNNER=DOCKER_EXEC` runs build steps in.',
    blocks: [
        {
            type: 'p',
            text: 'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.',
        },
        {
            type: 'table',
            head: ['Command', 'Does'],
            rows: [
                [
                    '`docker create [image]`',
                    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in',
                ],
                ['`docker start [image]`', 'starts it'],
                ['`docker stop [image]`', 'stops it'],
                ['`docker delete [image]`', 'removes it'],
                [
                    '`docker run <program> [params...]`',
                    'runs one program in the web image as a build step would, in `.crossbind/build`',
                ],
            ],
        },
        {
            type: 'code',
            file: 'shell',
            code: `crossbind docker create
crossbind config set RUNNER DOCKER_EXEC
crossbind build -p wasm`,
        },
        {
            type: 'p',
            text: 'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.',
        },
    ],
};
