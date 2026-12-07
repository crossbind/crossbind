import geotiff from '@crossbind/port-geotiff/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: { name: 'geotiff-standalone-napi' },
    extensions: [
        geotiff(),
        // A GeoTIFF is written and read through libtiff's own calls.
        cpp({ bindings: { headers: ['@crossbind/port-geotiff', '@crossbind/port-tiff'] } }),
    ],
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
