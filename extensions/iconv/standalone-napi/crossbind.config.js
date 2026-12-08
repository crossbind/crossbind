import iconv from '@crossbind/extension-iconv/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'iconv-standalone-napi' },
    extensions: [
        iconv(),
        cpp({ bindings: { headers: ['@crossbind/extension-iconv'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
