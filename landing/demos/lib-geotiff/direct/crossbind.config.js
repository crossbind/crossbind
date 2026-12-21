import geotiff from '@crossbind/extension-geotiff';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'geotiffdirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [geotiff()],
};
