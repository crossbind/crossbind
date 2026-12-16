import lerc from '@crossbind/extension-lerc';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'lercdirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [lerc()],
};
