import curl from '@crossbind/extension-curl';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [curl({ features: ['tools'] })],
};
