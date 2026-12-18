export default {
    slug: 'cli/docker',
    title: 'crossbind docker-exec',
    label: 'docker-exec',
    description: 'Reuse a Docker container across builds in a workspace.',
    lede: 'Reuse a Docker container across builds in a workspace. Select the runner with `CROSSBIND_RUNNER=docker-exec`.',
    blocks: [
        { type: 'code', file: 'shell', code: 'CROSSBIND_RUNNER=docker-exec crossbind build\ncrossbind docker-exec delete' },
        { type: 'p', text: 'The first build starts the container and leaves it available. A stopped container with the same name can block a later build. Remove it when no builds are running.' },
        {
            type: 'entries',
            items: [
                { name: '`docker-exec`', text: 'Show the commands for reusable containers.' },
                { name: '`docker-exec delete`', text: 'Remove the containers owned by this workspace. This can interrupt a running build in another project in the same workspace.' },
            ],
        },
    ],
};
