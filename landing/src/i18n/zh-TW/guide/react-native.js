// The guide's "React Native" page (src/guide/pages/react-native.js) in Chinese (Taiwan), keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        '透過 JSI 在 React Native 和 Expo 應用程式中呼叫 C++：安裝、Metro、iOS、Android 和 Expo。',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        '在 Android 和 iOS 上，你的 C++ 會在應用程式的 Gradle 和 Xcode 建置中編譯成原生函式庫，JavaScript 透過 JSI 呼叫它們，不使用 WebAssembly。和 Web 上一樣，你在元件中匯入標頭檔，並在 `initNative()` 之後呼叫它。',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        '執行 `crossbind build -o react-native -p ios` 產生 Xcode 封存，或執行 `crossbind build -o react-native -p android` 產生 Android 應用程式。Gradle 和 crossbind pod 會為所選的機器要求 `react-native-module`。pod 會為該 SDK 寫出一份連結清單，因此函式庫不需要各自的 podspec。不要把 `dist/` 和 `.crossbind/` 納入版本控制。',
    'Set up': '設定',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        '把執行階段套件安裝為依賴，讓 React Native 自動連結它們；把 `crossbind` 安裝為開發依賴。',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Android 建置需要 Docker 或[遠端執行器](/guide/remote-builds/)；iOS 建置在 Mac 上執行。兩者都需要[必要條件](/guide/quick-start/#prerequisites)中的行動裝置工具。在專案根目錄加入 `crossbind.config.mjs`；`crossbind add @crossbind/extension-zlib` 會連同 `-android` 和 `-ios` 套件一起安裝函式庫並把它列出：',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        '你的 C++ 程式碼放在 `src/native` 中。在元件中匯入它的標頭檔，並在 `initNative()` 完成後呼叫它（`Native` 是 `src/native/native.h` 中的一個類別）：',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        '如果想從範本開始：`{create} -- my-app Mobile "React Native" "Native CLI"`，或把最後一個引數換成 `Expo`。',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` 作為最外層的包裝函式包裝 Metro 的設定；你自己的設定、其他包裝函式和工作區請見 [Metro](/guide/metro/)：',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'iOS 函式庫直接在 Mac 上用 `/Applications/Xcode.app` 中的 Xcode 建置，支援 iOS 15.1 及更新版本。安裝 pod，然後執行應用程式：',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        '執行 `pod install` 加入 crossbind 的建置階段。Xcode 建置應用程式時，這些階段會為所選的 SDK 建置原生模組，並把它的資料檔案複製到應用程式中。',
    'An app on Swift Package Manager': '使用 Swift Package Manager 的應用程式',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'crossbind 的 iOS 部分透過 CocoaPods 安裝。在 Mac 上，`npx @react-native-community/cli init` 會用 Swift Package Manager 而不是 CocoaPods 來設定 React Native 0.87 及更新版本的新應用程式：建立應用程式時加上 `--skip-spm`，或用 `npx react-native spm deinit` 把這樣建立的應用程式改回 CocoaPods，再執行 `pod install`。',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'CI 中託管的 macOS 執行器同樣不需要 Docker：在 Mac 上，crossbind 會用 `@crossbind/bridge-tools` 產生 iOS 橋接層，npm 會在那裡隨 crossbind 一起安裝它。',
    'Xcode cannot find Node.js': 'Xcode 找不到 Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        '`crossbind` 建置階段會依名稱執行 `node`，使用的是 Xcode 的環境，而不是你的 shell 環境。如果在那裡找不到它，請建立一次連結：`ln -s $(which node) /usr/local/bin/node`。',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        '沒有額外的步驟：`npm run android` 會在 Gradle 中建置橋接層和你的 C++。',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI：`arm64-v8a` 和 `x86_64`，並依應用程式的 `reactNativeArchitectures` 縮小範圍。使用 `react-native-tvos` 的電視應用程式也會建置 32 位元的 `armeabi-v7a`，許多電視只能執行它。',
    "CMake 3.28 or newer, which the extension's CMake script requires.": 'CMake 3.28 或更新版本，這是擴充功能的 CMake 腳本所要求的。',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        '應用程式的 `ndkVersion` 要與 crossbind 映像檔建置時使用的 NDK 相同或更新：crossbind 的 Android 函式庫會連結該 NDK 的 `libc++_shared.so`。如果版本較舊或沒有設定，建置會停止，並指出要在 `android/build.gradle` 中設定的版本；Expo 應用程式的 prebuild 會設定它。',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 31.":
        '你的 C++ 會使用應用程式的 NDK，依應用程式的 `minSdkVersion` 編譯；應用程式未設定時為 24。預編譯函式庫來自 crossbind 的 Android 映像檔，以 API 級別 31 為目標建置。',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go 無法載入你的 C++，因此應用程式需要自己的原生專案，由 `expo prebuild` 產生。在執行 prebuild 之前，安裝和上面相同的套件，把 `crossbind` 加入 `app.json` 的外掛中，並在 `crossbind.config.mjs` 中列出 React Native 擴充功能；`crossbind add @crossbind/extension-react-native` 可以一步完成安裝和列出。',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        '在 prebuild 期間，擴充功能會為 crossbind 設定 iOS 專案：僅限 arm64 模擬器、最低 iOS 15.1，以及 iOS 27 要求的 UIScene 生命週期。用同樣的方式包裝 Expo 自己的 Metro 設定：',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        '安裝 `react-native-web` 後，Expo 的網頁建置會用 Expo 自己的指令把同樣的匯入編譯為 WebAssembly：各指令的作用請見 [Expo 的網頁建置](/guide/metro/#web)。',
    'Threads and files': '執行緒與檔案',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Android 和 iOS 建置一律使用裝置自身的執行緒實現多執行緒：不需要任何標頭，`useWorker` 也不適用。`threading` 只會影響 Expo 的 Web 建置。',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++ 開啟的是應用程式沙箱中的真實檔案；沒有 `/opfs` 或 `/memfs` 掛載點。',
    'Release builds': '發行建置',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'C++ 會在應用程式自身的建置中編譯，因此發行建置不需要額外的步驟：',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        '用 create-crossbind 建立的 React Native CLI 專案沒有 Android 發行金鑰，而裝置不會安裝未簽署的應用程式。在[加入您的金鑰](https://reactnative.dev/docs/signed-apk-android)之前，請用 `npx react-native run-android --mode deviceTest` 試用該建置。',
    Limits: '限制',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 或更新版本：在較舊的版本上，產生的橋接層會無法編譯，並出現與 `facebook::jsi::UUID` 或 `getRuntimeData` 有關的錯誤。',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'iOS 模擬器建置僅支援 arm64，因此需要搭載 Apple 晶片的 Mac。',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        '從函式庫標頭檔新匯入的函式，要等到下一次原生建置之後才能使用；在那之前，呼叫會以 `... is not bound in the native module` 失敗。',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) 和 [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) 是完整的應用程式。',
};
