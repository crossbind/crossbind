import matrix from '@crossbind/example-lib-prebuilt-matrix/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-example-backend-nodejs-native',
    },
    extensions: [cpp(), matrix()],
    paths: {
        config: import.meta.url,
        base: '../..', /* Delete this line for create-crossbind */
        output: 'dist',
    },
};
