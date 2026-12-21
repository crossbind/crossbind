import webp from '@crossbind/extension-webp';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'webpdirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [webp()],
};
