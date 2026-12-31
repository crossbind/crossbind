// The guide's "React Native" page (src/guide/pages/react-native.js) in Korean, keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        'JSI로 React Native와 Expo 앱에서 C++를 호출하세요: 설치, Metro, iOS, Android, Expo.',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        'Android와 iOS에서 C++는 앱의 Gradle 및 Xcode 빌드 안에서 네이티브 라이브러리로 컴파일되고, JavaScript는 WebAssembly 없이 JSI로 이를 호출합니다. 웹에서처럼 컴포넌트에서 헤더 파일을 가져오고 `initNative()` 후에 호출하세요.',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        'Xcode 아카이브에는 `crossbind build -o react-native -p ios`를, Android 애플리케이션에는 `crossbind build -o react-native -p android`를 실행하세요. Gradle과 crossbind pod는 선택한 머신용 `react-native-module`을 요청합니다. pod가 그 SDK용 링크 목록을 하나 작성하므로 라이브러리마다 podspec을 둘 필요가 없습니다. `dist/`와 `.crossbind/`는 버전 관리에서 제외하세요.',
    'Set up': '설정',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        'React Native가 자동으로 링크하도록 런타임 패키지는 의존성으로, `crossbind`는 개발 의존성으로 설치하세요.',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Android 빌드에는 Docker나 [원격 러너](/guide/remote-builds/)가 필요하고, iOS 빌드는 Mac에서 실행됩니다. 둘 다 [필요한 도구](/guide/quick-start/#prerequisites)의 모바일 도구가 필요합니다. 프로젝트 루트에 `crossbind.config.mjs`를 추가하세요. `crossbind add @crossbind/extension-zlib`는 라이브러리를 `-android`와 `-ios` 패키지와 함께 설치하고 나열합니다.',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        'C++ 코드는 `src/native`에 둡니다. 컴포넌트에서 헤더 파일을 가져오고 `initNative()`가 이행되면 호출하세요(`Native`는 `src/native/native.h`에 있는 클래스입니다).',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        '대신 템플릿에서 시작하려면 `{create} -- my-app Mobile "React Native" "Native CLI"`를 실행하거나, 마지막 인수로 `Expo`를 쓰세요.',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()`는 가장 바깥 래퍼로 Metro 설정을 감쌉니다. 기존 설정, 다른 래퍼, 워크스페이스는 [Metro](/guide/metro/)에 있습니다.',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'iOS 라이브러리는 `/Applications/Xcode.app`의 Xcode로 Mac에서 직접 iOS 15.1 이상용으로 빌드됩니다. pod를 설치한 다음 앱을 실행하세요.',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        '`pod install`을 실행해 crossbind 빌드 단계들을 추가하세요. Xcode가 앱을 빌드할 때 이 단계들이 선택한 SDK용 네이티브 모듈을 빌드하고, 그 데이터 파일을 앱에 복사합니다.',
    'An app on Swift Package Manager': 'Swift Package Manager를 쓰는 앱',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'crossbind의 iOS 쪽은 CocoaPods로 설치됩니다. Mac에서 `npx @react-native-community/cli init`은 React Native 0.87 이상의 새 앱을 CocoaPods 대신 Swift Package Manager로 구성합니다. 앱을 `--skip-spm`으로 만들거나, 그렇게 만든 앱을 `npx react-native spm deinit`으로 CocoaPods로 되돌린 다음 `pod install`을 실행하세요.',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'CI의 호스팅된 macOS 러너에도 Docker가 필요 없습니다. Mac에서 crossbind는 `@crossbind/bridge-tools`로 iOS 브리지를 만들며, npm이 그곳에서 crossbind와 함께 이를 설치합니다.',
    'Xcode cannot find Node.js': 'Xcode가 Node.js를 찾지 못할 때',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        '`crossbind` 빌드 단계는 셸이 아닌 Xcode의 환경에서 `node`를 이름으로 실행합니다. 그곳에서 찾지 못하면 한 번 링크하세요: `ln -s $(which node) /usr/local/bin/node`.',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        '별도 단계가 없습니다. `npm run android`가 Gradle 안에서 브리지와 C++ 코드를 빌드합니다.',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI: `arm64-v8a`와 `x86_64`. 앱의 `reactNativeArchitectures`에 맞춰 좁혀집니다. `react-native-tvos`를 쓰는 TV용 앱은 많은 TV가 유일하게 실행하는 32비트 `armeabi-v7a`용으로도 빌드됩니다.',
    "CMake 3.28 or newer, which the extension's CMake script requires.": 'CMake 3.28 이상. 확장의 CMake 스크립트가 요구합니다.',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        '앱의 `ndkVersion`은 crossbind 이미지가 빌드에 쓰는 NDK이거나 그보다 새 버전이어야 합니다. crossbind의 Android 라이브러리는 그 NDK의 `libc++_shared.so`를 링크합니다. 더 오래된 버전이거나 설정하지 않았다면 빌드가 멈추고 `android/build.gradle`에 설정할 버전을 알려 줍니다. Expo 앱은 prebuild가 이를 설정합니다.',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 33.":
        'C++ 코드는 앱의 `minSdkVersion`(앱이 설정하지 않으면 24)에서 앱의 NDK로 컴파일됩니다. 미리 빌드된 라이브러리는 crossbind의 Android 이미지에서 오며, API 수준 33을 대상으로 빌드되었습니다.',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go는 C++ 코드를 불러올 수 없으므로, 앱에 `expo prebuild`가 생성하는 자체 네이티브 프로젝트가 필요합니다. prebuild 전에 위와 같은 패키지를 설치하고, `app.json`의 plugins에 `crossbind`를 추가하고, `crossbind.config.mjs`에 React Native 확장을 나열하세요. `crossbind add @crossbind/extension-react-native`는 설치와 나열을 한 번에 합니다.',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        'prebuild 중에 확장이 crossbind용으로 iOS 프로젝트를 설정합니다. arm64 시뮬레이터만, 최소 iOS 15.1, 그리고 iOS 27이 요구하는 UIScene 수명 주기입니다. Expo 자체의 Metro 설정도 같은 방식으로 감싸세요.',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        '`react-native-web`을 설치하면 Expo 웹 빌드는 Expo 자체 명령으로 같은 import를 WebAssembly로 컴파일합니다. 각 명령이 하는 일은 [Expo 웹 빌드](/guide/metro/#web)에 있습니다.',
    'Threads and files': '스레드와 파일',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Android와 iOS 빌드는 항상 기기 자체의 스레드를 쓰는 멀티스레드입니다. 헤더가 필요 없고 `useWorker`는 적용되지 않습니다. `threading`은 Expo 웹 빌드만 바꿉니다.',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++는 앱의 샌드박스에서 실제 파일을 엽니다. `/opfs`나 `/memfs` 마운트는 없습니다.',
    'Release builds': '릴리스 빌드',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'C++ 코드는 앱 자체의 빌드 안에서 컴파일되므로 릴리스 빌드에 추가 단계가 필요 없습니다.',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        'create-crossbind로 만든 React Native CLI 프로젝트에는 Android 릴리스 키가 없으며, 기기는 서명되지 않은 앱을 설치하지 않습니다. [키를 추가하기](https://reactnative.dev/docs/signed-apk-android) 전에는 `npx react-native run-android --mode deviceTest`로 빌드를 시험해 보세요.',
    Limits: '제한',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 이상: 그보다 오래된 버전에서는 생성된 브리지가 `facebook::jsi::UUID`나 `getRuntimeData` 관련 오류와 함께 컴파일되지 않습니다.',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'iOS 시뮬레이터 빌드는 arm64 전용이므로 Apple silicon Mac이 필요합니다.',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        '라이브러리의 헤더 파일에서 새로 가져온 함수는 다음 네이티브 빌드 이후에만 동작합니다. 그 전까지 호출은 `... is not bound in the native module`로 실패합니다.',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli)와 [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo)는 완성된 앱입니다.',
};
