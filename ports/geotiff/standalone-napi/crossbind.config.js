import geotiff from '@crossbind/port-geotiff/crossbind.extension.js';

export default {
    general: { name: 'geotiff-standalone-napi' },
    extensions: [geotiff()],
    export: {
        // A GeoTIFF is written and read through libtiff's own calls.
        bindings: { headers: ['@crossbind/port-geotiff', '@crossbind/port-tiff'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
