import openssl from '@crossbind/extension-openssl';

export default {
    name: 'openssl-tool',
    output: 'wasi-cli',
    platforms: ['wasi'],
    extensions: [openssl()],
    // A separate output folder: crossbind 2.0.0-beta.60 stops with ENOENT at the end of a WASI build
    // whose dependencies ship data (OpenSSL's CA certificates here) when output is the build folder.
};
