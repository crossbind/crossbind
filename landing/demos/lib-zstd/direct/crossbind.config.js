import zstd from '@crossbind/extension-zstd';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    name: 'zstddirect',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [zstd()],
};
