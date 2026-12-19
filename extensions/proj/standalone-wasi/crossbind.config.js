import proj from '@crossbind/extension-proj';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [proj({ features: ['tools'] })],
};
