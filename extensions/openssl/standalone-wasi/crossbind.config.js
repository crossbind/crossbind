import openssl from '@crossbind/extension-openssl';

export default {
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [openssl({ features: ['tools'] })],
};
