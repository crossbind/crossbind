import zlib from '@crossbind/port-zlib/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'zlib-standalone-napi' },
    extensions: [
        zlib(),
        cpp({ bindings: { headers: ['@crossbind/port-zlib'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
