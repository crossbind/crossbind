import jpegturbo from '@crossbind/extension-jpegturbo/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'jpegturbodirect' },
    extensions: [jpegturbo()],
    paths: { config: import.meta.url },
};
