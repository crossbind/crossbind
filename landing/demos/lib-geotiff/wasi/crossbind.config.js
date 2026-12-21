import geotiff from '@crossbind/extension-geotiff';

export default {
    name: 'geotiff-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [geotiff()],
};
