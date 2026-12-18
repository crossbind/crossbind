import reactNative from '@crossbind/extension-react-native';
import matrix from '@crossbind/example-lib-prebuilt-matrix';
import cpp from '@crossbind/extension-cpp';

export default {
    output: 'react-native',
    platforms: ['ios', 'android'],
    extensions: [reactNative(), cpp(), matrix()],
};
