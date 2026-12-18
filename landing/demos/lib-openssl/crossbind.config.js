import openssl from '@crossbind/extension-openssl/crossbind.extension.js';

export default {
    general: { name: 'opensslapps' },
    extensions: [openssl()],
    paths: { config: import.meta.url },
};
