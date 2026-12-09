import zlib from '@crossbind/extension-zlib/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'zlibdirect' },
    extensions: [zlib()],
    paths: { config: import.meta.url },
};
