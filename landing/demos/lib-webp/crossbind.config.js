import webp from '@crossbind/extension-webp';

export default {
    name: 'webpapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [webp()],
};
