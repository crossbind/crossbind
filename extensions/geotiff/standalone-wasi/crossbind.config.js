import geotiff from '@crossbind/extension-geotiff';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [geotiff({ features: ['tools'] })],
};
