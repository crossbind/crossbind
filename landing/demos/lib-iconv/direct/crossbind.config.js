import iconv from '@crossbind/extension-iconv/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'iconvdirect' },
    extensions: [iconv()],
    paths: { config: import.meta.url },
};
