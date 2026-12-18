import expat from '@crossbind/extension-expat';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'expatdirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [expat()],
};
