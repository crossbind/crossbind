import androidKey from '@crossbind/extension-android-key';
import { APPLE_TEAM } from '@crossbind/extension-macos/settings';
import expo from './src/expo.cjs';
import modules from './src/modules.js';
import app from './src/product.js';

// The project's own Xcode and Gradle builds ask only for the module, never the whole app again.
export default function reactNative() {
    return {
        name: 'react-native', contract: 13, root: import.meta.dirname,
        extensions: [androidKey()],
        settings: APPLE_TEAM,
        integration: {
            wraps: config => expo.isExpoConfig(config),
            wrap: (api, config) => expo.withCrossbind(config),
        },
        outputs: { 'react-native-module': modules, 'react-native': app },
    };
}
