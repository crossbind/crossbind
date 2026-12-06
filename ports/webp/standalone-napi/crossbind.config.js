import webp from '@crossbind/port-webp/crossbind.extension.js';

export default {
    general: { name: 'webp-standalone-napi' },
    extensions: [webp()],
    export: {
        bindings: { headers: ['@crossbind/port-webp'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
