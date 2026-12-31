import { CREATE_COMMAND, REPO_URL } from '../../data.js';
import { fill } from '../../i18n/index.js';
import { RELEASE } from '../../release.js';

const tag = RELEASE.distTagSuffix;

const metroConfig = (from) => `const { getDefaultConfig } = require('${from}');
const crossbind = require('crossbind');

module.exports = crossbind(getDefaultConfig(__dirname));`;

export default {
    slug: 'react-native',
    title: 'React Native',
    description: 'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.',
    lede: 'On Android and iOS your C++ compiles to native libraries inside the app\'s Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.',
    blocks: [
        { type: 'p', text: 'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.' },
        { type: 'h2', id: 'setup', text: 'Set up' },
        {
            type: 'p',
            text: 'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.',
        },
        {
            type: 'code',
            file: 'shell',
            code: `npm install @crossbind/extension-react-native${tag} \\
    @crossbind/extension-react-native-ios${tag} \\
    @crossbind/core-embind-jsi${tag}
npm install --save-dev crossbind${tag}`,
        },
        {
            type: 'p',
            text: 'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import reactNative from '@crossbind/extension-react-native';
import cpp from '@crossbind/extension-cpp';
import zlib from '@crossbind/extension-zlib';

export default {
    extensions: [reactNative(), cpp(), zlib()],
    output: 'react-native',
    platforms: ['ios', 'android'],
};`,
        },
        {
            type: 'p',
            text: 'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):',
        },
        {
            type: 'code',
            file: 'src/App.tsx',
            code: `import { useEffect, useState } from 'react';
import { Text } from 'react-native';
import { initNative, Native } from './native/native.h';

export default function App() {
    const [message, setMessage] = useState('loading');

    useEffect(() => {
        initNative().then(() => setMessage(Native.sample()));
    }, []);

    return <Text>{message}</Text>;
}`,
        },
        {
            type: 'p',
            text: fill('To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.', { create: CREATE_COMMAND }),
        },

        { type: 'h2', id: 'metro', text: 'Metro' },
        {
            type: 'p',
            text: '`crossbind()` wraps Metro\'s config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:',
        },
        { type: 'code', file: 'metro.config.js', code: metroConfig('@react-native/metro-config') },

        { type: 'h2', id: 'ios', text: 'iOS' },
        {
            type: 'p',
            text: 'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:',
        },
        {
            type: 'code',
            file: 'shell',
            code: `cd ios && pod install && cd ..
npm run ios`,
        },
        {
            type: 'p',
            text: 'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.',
        },
        {
            type: 'callout',
            tone: 'warn',
            title: 'An app on Swift Package Manager',
            text: "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.",
        },
        {
            type: 'p',
            text: 'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.',
        },
        {
            type: 'callout',
            tone: 'warn',
            title: 'Xcode cannot find Node.js',
            text: 'The `crossbind` build phase runs `node` by name, from Xcode\'s environment rather than your shell\'s. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.',
        },

        { type: 'h2', id: 'android', text: 'Android' },
        {
            type: 'p',
            text: 'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.',
        },
        { type: 'code', file: 'shell', code: 'npm run android' },
        {
            type: 'ul',
            items: [
                'ABIs: `arm64-v8a` and `x86_64`, narrowed to the app\'s `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.',
                'CMake 3.28 or newer, which the extension\'s CMake script requires.',
                "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.",
                'Your C++ compiles with the app\'s NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind\'s Android image, built against API level 31.',
            ],
        },

        { type: 'h2', id: 'expo', text: 'Expo' },
        {
            type: 'p',
            text: "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.",
        },
        {
            type: 'code',
            file: 'app.json',
            code: `{
    "expo": {
        "plugins": ["crossbind"]
    }
}`,
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import reactNative from '@crossbind/extension-react-native';

export default {
    extensions: [reactNative()],
    output: 'react-native',
    platforms: ['ios', 'android'],
};`,
        },
        {
            type: 'p',
            text: "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:",
        },
        { type: 'code', file: 'metro.config.js', code: metroConfig('expo/metro-config') },
        {
            type: 'code',
            file: 'shell',
            code: `npx expo prebuild
npx expo run:ios
npx expo run:android`,
        },
        {
            type: 'p',
            text: "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.",
        },
        {
            type: 'code',
            file: 'shell',
            code: `npx expo start --web
npx expo export -p web --clear`,
        },

        { type: 'h2', id: 'threads-files', text: 'Threads and files' },
        {
            type: 'p',
            text: 'Android and iOS builds are always multithreaded with the device\'s own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.',
        },
        {
            type: 'p',
            text: 'C++ opens real files in the app\'s sandbox; there are no `/opfs` or `/memfs` mounts.',
        },

        { type: 'h2', id: 'release', text: 'Release builds' },
        { type: 'p', text: 'The C++ compiles inside the app\'s own build, so a release build needs no extra step:' },
        {
            type: 'code',
            file: 'shell',
            code: `npx react-native run-ios --mode Release
npx react-native run-android --mode Release
npx expo run:ios --configuration Release
npx expo run:android --variant release`,
        },
        {
            type: 'p',
            text: 'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.',
        },

        { type: 'h2', id: 'limits', text: 'Limits' },
        {
            type: 'ul',
            items: [
                'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.',
                'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.',
                'A function newly imported from a library\'s header works only after the next native build; until then the call fails with `... is not bound in the native module`.',
            ],
        },

        {
            type: 'p',
            text: `[examples/mobile-reactnative-cli](${REPO_URL}/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](${REPO_URL}/tree/main/examples/mobile-reactnative-expo) are complete apps.`,
        },
    ],
};
