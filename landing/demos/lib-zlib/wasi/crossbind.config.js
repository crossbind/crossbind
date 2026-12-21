import zlib from '@crossbind/extension-zlib';

export default {
    name: 'zlib-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [zlib()],
};
