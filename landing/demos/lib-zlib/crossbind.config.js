import zlib from '@crossbind/extension-zlib';

export default {
    name: 'zlibapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [zlib()],
};
