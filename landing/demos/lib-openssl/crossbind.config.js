import openssl from '@crossbind/extension-openssl';

export default {
    name: 'opensslapps',
    output: 'browser',
    platforms: ['wasm'],
    extensions: [openssl()],
};
