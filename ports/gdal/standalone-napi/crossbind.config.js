import gdal from '@crossbind/port-gdal/crossbind.extension.js';

export default {
    general: { name: 'gdal-standalone-napi' },
    extensions: [gdal()],
    export: {
        bindings: { headers: ['@crossbind/port-gdal'] },
    },
    paths: {
        config: import.meta.url,
        base: '../../..',
        output: 'dist',
    },
};
