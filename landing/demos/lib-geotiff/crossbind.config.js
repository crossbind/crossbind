import geotiff from '@crossbind/extension-geotiff';

export default {
    name: 'geotiffapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [geotiff()],
};
