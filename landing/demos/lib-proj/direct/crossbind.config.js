import proj from '@crossbind/extension-proj';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'projdirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [proj()],
};
