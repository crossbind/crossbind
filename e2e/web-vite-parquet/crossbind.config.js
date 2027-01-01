import cpp from '@crossbind/extension-cpp';
import gdal from '@crossbind/extension-gdal';

export default {
    name: 'crossbind-e2e-web-vite-parquet',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [cpp(), gdal({ features: ['parquet'] })],
};
