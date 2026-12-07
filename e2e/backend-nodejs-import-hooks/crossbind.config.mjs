import cargo from '@crossbind/extension-cargo/crossbind.extension.js';
import conan from '@crossbind/extension-conan/crossbind.extension.js';
import matrix from '@crossbind/example-lib-prebuilt-matrix/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-e2e-backend-nodejs-import-hooks',
    },
    extensions: [cpp(), matrix(), conan({ zlib: '1.3.2' }), cargo({ semver: '1' })],
    paths: {
        config: import.meta.url,
        base: '../..',
        output: 'dist',
    },
};
