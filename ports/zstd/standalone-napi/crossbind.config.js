import zstd from '@crossbind/extension-zstd/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'zstd-standalone-napi' },
    extensions: [
        zstd(),
        cpp({ bindings: { headers: ['@crossbind/extension-zstd'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
