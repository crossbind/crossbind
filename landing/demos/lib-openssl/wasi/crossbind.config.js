import openssl from '@crossbind/extension-openssl';

export default {
    name: 'openssl-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [openssl()],
};
