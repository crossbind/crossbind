export default {
    slug: 'cli/clean-deps',
    title: 'crossbind clean-deps',
    label: 'clean-deps',
    description: 'Deletes the dependencies built from source.',
    lede: 'Deletes what `--rebuild-deps` built.',
    blocks: [
        {
            type: 'p',
            text: '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.',
        },
    ],
};
