import iconv from '@crossbind/extension-iconv';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'iconvdirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [iconv()],
};
