import zlib from '@crossbind/port-zlib/crossbind.extension.js';

export default {
    general: { name: 'zlib-standalone-napi' },
    extensions: [zlib()],
    export: {
        bindings: { headers: ['@crossbind/port-zlib'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
