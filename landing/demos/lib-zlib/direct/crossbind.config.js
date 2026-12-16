import zlib from '@crossbind/extension-zlib';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'zlibdirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [zlib()],
};
