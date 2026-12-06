import openssl from '@crossbind/port-openssl/crossbind.extension.js';

export default {
    general: { name: 'openssl-standalone-napi' },
    extensions: [openssl()],
    export: {
        bindings: { headers: ['@crossbind/port-openssl'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
