import gdal from '@crossbind/extension-gdal/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'gdal-standalone-napi' },
    extensions: [
        gdal(),
        cpp({ bindings: { headers: ['@crossbind/extension-gdal'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
