import proj from '@crossbind/extension-proj/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'projdirect' },
    extensions: [proj()],
    paths: { config: import.meta.url },
};
