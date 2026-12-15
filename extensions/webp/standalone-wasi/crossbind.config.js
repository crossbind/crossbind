import webp from '@crossbind/extension-webp';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [webp({ features: ['tools'] })],
};
