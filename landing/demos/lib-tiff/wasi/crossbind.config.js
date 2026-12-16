import tiff from '@crossbind/extension-tiff';

export default {
    name: 'tiff-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [tiff()],
};
