import matrix from '@crossbind/example-lib-prebuilt-matrix/crossbind.extension.js';
import reactNative from '@crossbind/extension-react-native/crossbind.extension.js';

export default {
    extensions: [
        matrix(),
        reactNative(),
    ],
    paths: {
        config: import.meta.url,
        base: '../..', /* Delete this line for create-crossbind */
    },
};
