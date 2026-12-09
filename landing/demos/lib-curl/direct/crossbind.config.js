import curl from '@crossbind/extension-curl/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'curldirect' },
    extensions: [curl()],
    paths: { config: import.meta.url },
};
