import webp from '@crossbind/port-webp/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'webpdirect' },
    extensions: [webp()],
    paths: { config: import.meta.url },
};
