import gdal from '@crossbind/extension-gdal';

export default {
    name: 'gdal-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [gdal()],
};
