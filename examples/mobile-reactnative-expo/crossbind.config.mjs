import matrix from '@crossbind/example-lib-prebuilt-matrix';
import reactNative from '@crossbind/extension-react-native';
import cpp from '@crossbind/extension-cpp';

export default {
    output: 'react-native',
    platforms: ['ios', 'android'],
    extensions: [
        cpp(),
        matrix(),
        reactNative(),
    ],
};
