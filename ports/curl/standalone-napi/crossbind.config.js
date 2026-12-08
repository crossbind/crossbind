import curl from '@crossbind/extension-curl/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'curl-standalone-napi' },
    extensions: [
        curl(),
        cpp({ bindings: { headers: ['@crossbind/extension-curl'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
