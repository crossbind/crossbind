import geotiff from '@crossbind/extension-geotiff/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'geotiff-standalone-napi' },
    extensions: [
        geotiff(),
        // A GeoTIFF is written and read through libtiff's own calls.
        cpp({ bindings: { headers: ['@crossbind/extension-geotiff', '@crossbind/extension-tiff'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
