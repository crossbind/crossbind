import tiff from '@crossbind/extension-tiff';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'tiffdirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [tiff()],
};
