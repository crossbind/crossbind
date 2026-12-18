import zstd from '@crossbind/extension-zstd';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [zstd({ features: ['tools'] })],
};
