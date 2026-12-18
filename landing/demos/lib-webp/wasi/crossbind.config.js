import webp from '@crossbind/extension-webp';

export default {
    name: 'webp-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [webp()],
};
