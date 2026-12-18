import webp from '@crossbind/extension-webp/crossbind.extension.js';

export default {
    general: { name: 'webpapps' },
    extensions: [webp()],
    paths: { config: import.meta.url },
};
