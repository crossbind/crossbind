import cpp from '@crossbind/extension-cpp';
import gdal from '@crossbind/extension-gdal';
import hdf5 from '@crossbind/extension-hdf5';

export default {
    name: 'crossbind-e2e-web-vite-gdal-features',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [cpp(), hdf5(), gdal({ features: ['hdf5', 'parquet'] })],
};
