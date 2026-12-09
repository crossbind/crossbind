import webp from '@crossbind/extension-webp/crossbind.extension.js';

export default {
    general: { name: 'webp-tool' },
    extensions: [webp()],
    paths: { config: import.meta.url },
};
