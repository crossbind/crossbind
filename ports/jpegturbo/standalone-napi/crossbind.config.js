import jpegturbo from '@crossbind/extension-jpegturbo/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'jpegturbo-standalone-napi' },
    extensions: [
        jpegturbo(),
        cpp({ bindings: { headers: ['@crossbind/extension-jpegturbo'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
