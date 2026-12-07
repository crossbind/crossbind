import curl from '@crossbind/port-curl/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'curl-standalone-napi' },
    extensions: [
        curl(),
        cpp({ bindings: { headers: ['@crossbind/port-curl'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
