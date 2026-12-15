import tiff from '@crossbind/extension-tiff';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [tiff({ features: ['tools'] })],
};
