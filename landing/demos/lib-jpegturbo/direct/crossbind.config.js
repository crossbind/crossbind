import jpegturbo from '@crossbind/extension-jpegturbo';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'jpegturbodirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [jpegturbo()],
};
