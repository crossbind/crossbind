import openssl from '@crossbind/extension-openssl';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'openssldirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [openssl()],
};
