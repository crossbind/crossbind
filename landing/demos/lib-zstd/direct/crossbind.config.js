import zstd from '@crossbind/extension-zstd/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'zstddirect' },
    extensions: [zstd()],
    paths: { config: import.meta.url },
};
