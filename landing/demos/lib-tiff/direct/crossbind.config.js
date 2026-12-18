import tiff from '@crossbind/extension-tiff/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'tiffdirect' },
    extensions: [tiff()],
    paths: { config: import.meta.url },
};
