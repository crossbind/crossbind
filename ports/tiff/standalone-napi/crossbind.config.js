import tiff from '@crossbind/port-tiff/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'tiff-standalone-napi' },
    extensions: [
        tiff(),
        cpp({ bindings: { headers: ['@crossbind/port-tiff'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
