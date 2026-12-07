import webp from '@crossbind/port-webp/crossbind.extension.js';

export default {
    general: { name: 'webpapps' },
    extensions: [webp()],
    paths: { config: import.meta.url },
};
