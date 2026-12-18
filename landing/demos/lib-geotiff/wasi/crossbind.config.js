import geotiff from '@crossbind/extension-geotiff';

export default {
    name: 'geotiff-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [geotiff()],
    // PROJ's data folder is copied from the build directory to dist/data, so the two must differ.
};
