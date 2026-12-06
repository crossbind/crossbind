import matrix from '@crossbind/example-lib-prebuilt-matrix/crossbind.extension.js';

export default {
    general: {
        name: 'crossbind-example-desktop-electron',
    },
    extensions: [matrix()],
    paths: {
        config: import.meta.url,
        base: '../..', /* Delete this line for create-crossbind */
        output: 'dist',
    },
};
