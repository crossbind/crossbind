import zstd from '@crossbind/extension-zstd';

export default {
    name: 'zstd-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [zstd()],
};
