import webp from '@crossbind/port-webp/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'webp-standalone-napi' },
    extensions: [
        webp(),
        cpp({ bindings: { headers: ['@crossbind/port-webp'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
