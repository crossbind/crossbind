import matrix from '@crossbind/example-lib-prebuilt-matrix';
import cpp from '@crossbind/extension-cpp';

export default {
    name: 'crossbind-example-backend-nodejs-wasm',
    output: 'node',
    platforms: ['wasm'],
    extensions: [cpp(), matrix()],
};
