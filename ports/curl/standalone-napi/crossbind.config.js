import curl from '@crossbind/port-curl/crossbind.extension.js';

export default {
    general: { name: 'curl-standalone-napi' },
    extensions: [curl()],
    export: {
        bindings: { headers: ['@crossbind/port-curl'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
