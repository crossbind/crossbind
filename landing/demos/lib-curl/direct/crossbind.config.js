import curl from '@crossbind/extension-curl';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'curldirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [curl()],
};
