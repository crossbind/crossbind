import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-example-lib-prebuilt-matrix',
    },
    export: {
        type: 'cmake',
    },
    extensions: [cpp({ types: true })],
    paths: {
        config: import.meta.url,
        base: '../..', /* Delete this line for create-crossbind */
        output: 'dist',
    },
};
