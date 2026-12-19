import gdal from '@crossbind/extension-gdal';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [gdal({ features: ['tools'] })],
};
