import iconv from '@crossbind/port-iconv/crossbind.extension.js';

export default {
    general: { name: 'iconv-standalone-napi' },
    extensions: [iconv()],
    export: {
        bindings: { headers: ['@crossbind/port-iconv'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
