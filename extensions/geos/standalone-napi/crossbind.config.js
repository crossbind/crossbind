import geos from '@crossbind/extension-geos/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'geos-standalone-napi' },
    extensions: [
        geos(),
        cpp({ bindings: { headers: ['@crossbind/extension-geos'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
