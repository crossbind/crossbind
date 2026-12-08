import openssl from '@crossbind/extension-openssl/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'openssl-standalone-napi' },
    extensions: [
        openssl(),
        cpp({ bindings: { headers: ['@crossbind/extension-openssl'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
