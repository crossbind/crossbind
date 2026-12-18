import geotiff from '@crossbind/extension-geotiff/crossbind.extension.js';

export default {
    general: { name: 'geotiff-tool' },
    extensions: [geotiff()],
    // PROJ's data folder is copied from the build directory to dist/data, so the two must differ.
    paths: { config: import.meta.url, output: 'dist' },
};
