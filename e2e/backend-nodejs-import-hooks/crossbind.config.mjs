import cargo from '@crossbind/extension-cargo';
import conan from '@crossbind/extension-conan';
import matrix from '@crossbind/example-lib-prebuilt-matrix';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-e2e-backend-nodejs-import-hooks',
    output: 'node',
    platforms: ['wasm'],
    extensions: [cpp(), matrix(), conan({ zlib: '1.3.2' }), cargo({ semver: '1' })],
};
