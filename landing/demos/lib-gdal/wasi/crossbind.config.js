import gdal from '@crossbind/extension-gdal';

export default {
    name: 'gdal-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [gdal()],
    // The program and the GDAL and PROJ data it reads land in dist/.
};
