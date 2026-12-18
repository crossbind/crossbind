import gdal from '@crossbind/extension-gdal/crossbind.extension.js';

export default {
    general: { name: 'gdal-tool' },
    extensions: [gdal()],
    // The program and the GDAL and PROJ data it reads land in dist/.
    paths: { config: import.meta.url, output: 'dist' },
};
