import openssl from '@crossbind/port-openssl/crossbind.extension.js';

export default {
    general: { name: 'opensslapps' },
    extensions: [openssl()],
    paths: { config: import.meta.url },
};
