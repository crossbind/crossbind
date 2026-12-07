import jpegturbo from '@crossbind/port-jpegturbo/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'jpegturbo-standalone-napi' },
    extensions: [
        jpegturbo(),
        cpp({ bindings: { headers: ['@crossbind/port-jpegturbo'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
