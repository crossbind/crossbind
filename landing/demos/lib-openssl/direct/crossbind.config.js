import openssl from '@crossbind/extension-openssl/crossbind.extension.js';

// No C++ in this project: every binding comes from the port headers the JavaScript imports.
export default {
    general: { name: 'openssldirect' },
    extensions: [openssl()],
    paths: { config: import.meta.url },
};
