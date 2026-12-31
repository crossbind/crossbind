// The guide's "React Native" page (src/guide/pages/react-native.js) in Chinese (China), keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        '通过 JSI 在 React Native 和 Expo 应用中调用 C++：安装、Metro、iOS、Android 和 Expo。',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        '在 Android 和 iOS 上，你的 C++ 会在应用的 Gradle 和 Xcode 构建中编译成原生库，JavaScript 通过 JSI 调用它们，不使用 WebAssembly。与 Web 上一样，你在组件中导入头文件，并在 `initNative()` 之后调用它。',
    'Run `crossbind build -o react-native -p ios` for the Xcode archive or `crossbind build -o react-native -p android` for the Android application. Gradle and the crossbind pod request `react-native-module` for the selected machine. The pod writes one link list for that SDK, so libraries need no individual podspecs. Keep `dist/` and `.crossbind/` out of version control.':
        '运行 `crossbind build -o react-native -p ios` 生成 Xcode 归档，或运行 `crossbind build -o react-native -p android` 生成 Android 应用。Gradle 和 crossbind pod 会为所选的机器请求 `react-native-module`。pod 会为该 SDK 写出一份链接列表，因此库不需要各自的 podspec。不要把 `dist/` 和 `.crossbind/` 纳入版本控制。',
    'Set up': '设置',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        '把运行时包安装为依赖，以便 React Native 自动链接它们；把 `crossbind` 安装为开发依赖。',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/extension-zlib` installs a library with its `-android` and `-ios` packages and lists it:':
        'Android 构建需要 Docker 或[远程运行器](/guide/remote-builds/)；iOS 构建在 Mac 上运行。两者都需要[前提条件](/guide/quick-start/#prerequisites)中的移动端工具。在项目根目录添加 `crossbind.config.mjs`；`crossbind add @crossbind/extension-zlib` 会连同 `-android` 和 `-ios` 包一起安装库并把它列出：',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        '你的 C++ 代码放在 `src/native` 中。在组件中导入它的头文件，并在 `initNative()` 完成后调用它（`Native` 是 `src/native/native.h` 中的一个类）：',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        '如果想从模板开始：`{create} -- my-app Mobile "React Native" "Native CLI"`，或把最后一个参数换成 `Expo`。',
    Metro: 'Metro',
    "`crossbind()` wraps Metro's config, as the outermost wrapper; [Metro](/guide/metro/) has a config of your own, other wrappers and workspaces:":
        '`crossbind()` 作为最外层的包装器包装 Metro 的配置；你自己的配置、其他包装器和工作空间见 [Metro](/guide/metro/)：',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'iOS 库直接在 Mac 上用 `/Applications/Xcode.app` 中的 Xcode 构建，支持 iOS 15.1 及更高版本。安装 pod，然后运行应用：',
    'Run `pod install` to add the crossbind build phases. When Xcode builds the app, they build the native module for the selected SDK and copy its data files into the app.':
        '运行 `pod install` 添加 crossbind 的构建阶段。Xcode 构建应用时，这些阶段会为所选的 SDK 构建原生模块，并把它的数据文件复制到应用中。',
    'An app on Swift Package Manager': '使用 Swift Package Manager 的应用',
    "crossbind's iOS side installs with CocoaPods. On a Mac, `npx @react-native-community/cli init` sets a new React Native 0.87 or newer app up with Swift Package Manager instead: create the app with `--skip-spm`, or bring one created that way back to CocoaPods with `npx react-native spm deinit`, then `pod install`.":
        'crossbind 的 iOS 部分通过 CocoaPods 安装。在 Mac 上，`npx @react-native-community/cli init` 会用 Swift Package Manager 而不是 CocoaPods 来配置 React Native 0.87 及更高版本的新应用：创建应用时加上 `--skip-spm`，或者用 `npx react-native spm deinit` 把这样创建的应用改回 CocoaPods，再运行 `pod install`。',
    'A hosted macOS runner in CI needs no Docker either: on a Mac, crossbind makes the iOS bridges with `@crossbind/bridge-tools`, which npm installs with crossbind there.':
        'CI 中托管的 macOS 运行器同样不需要 Docker：在 Mac 上，crossbind 用 `@crossbind/bridge-tools` 生成 iOS 桥接层，npm 会在那里随 crossbind 一起安装它。',
    'Xcode cannot find Node.js': 'Xcode 找不到 Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        '`crossbind` 构建阶段按名称运行 `node`，使用的是 Xcode 的环境，而不是你的 shell 环境。如果在那里找不到它，请链接一次：`ln -s $(which node) /usr/local/bin/node`。',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        '没有单独的步骤：`npm run android` 会在 Gradle 中构建桥接层和你的 C++。',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`. An app for TVs, on `react-native-tvos`, builds the 32-bit `armeabi-v7a` too, which many a TV runs alone.":
        'ABI：`arm64-v8a` 和 `x86_64`，并按应用的 `reactNativeArchitectures` 缩小范围。使用 `react-native-tvos` 的电视应用还会构建 32 位的 `armeabi-v7a`，许多电视只能运行它。',
    "CMake 3.28 or newer, which the extension's CMake script requires.": 'CMake 3.28 或更新版本，这是扩展的 CMake 脚本所要求的。',
    "The app's `ndkVersion` is the NDK crossbind's images build with, or a newer one: crossbind's Android libraries link that NDK's `libc++_shared.so`. On an older one, or with none set, the build stops and names the version to set in `android/build.gradle`; an Expo app's prebuild sets it.":
        '应用的 `ndkVersion` 要与 crossbind 镜像构建时使用的 NDK 相同或更新：crossbind 的 Android 库会链接该 NDK 的 `libc++_shared.so`。如果版本更旧或没有设置，构建会停止，并给出要在 `android/build.gradle` 中设置的版本；Expo 应用的 prebuild 会设置它。',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The prebuilt libraries come from crossbind's Android image, built against API level 33.":
        '你的 C++ 使用应用的 NDK，按应用的 `minSdkVersion` 编译；应用未设置时为 24。预编译库来自 crossbind 的 Android 镜像，针对 API 级别 33 构建。',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go 无法加载你的 C++，因此应用需要自己的原生项目，由 `expo prebuild` 生成。在执行 prebuild 之前，安装与上文相同的包，把 `crossbind` 添加到 `app.json` 的插件中，并在 `crossbind.config.mjs` 中列出 React Native 扩展；`crossbind add @crossbind/extension-react-native` 可以一步完成安装和列出。',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        '在 prebuild 期间，扩展会为 crossbind 设置 iOS 项目：仅限 arm64 模拟器、最低 iOS 15.1，以及 iOS 27 要求的 UIScene 生命周期。用同样的方式包装 Expo 自己的 Metro 配置：',
    "Expo's web build compiles the same imports to WebAssembly with Expo's own commands, once `react-native-web` is installed: [Expo's web build](/guide/metro/#web) has what each does.":
        '安装 `react-native-web` 后，Expo 的 Web 构建会用 Expo 自己的命令把同样的导入编译为 WebAssembly：每条命令的作用见 [Expo 的 Web 构建](/guide/metro/#web)。',
    'Threads and files': '线程与文件',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `threading` changes only the Expo web build.":
        'Android 和 iOS 构建始终使用设备自身的线程实现多线程：不需要任何标头，`useWorker` 也不适用。`threading` 只影响 Expo 的 Web 构建。',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++ 打开的是应用沙盒中的真实文件；没有 `/opfs` 或 `/memfs` 挂载点。',
    'Release builds': '发布构建',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'C++ 在应用自身的构建中编译，因此发布构建不需要额外的步骤：',
    'A React Native CLI project from create-crossbind has no Android release key, and a device installs no unsigned app. Until you [add your key](https://reactnative.dev/docs/signed-apk-android), try the build with `npx react-native run-android --mode deviceTest`.':
        '用 create-crossbind 创建的 React Native CLI 项目没有 Android 发布密钥，而设备不会安装未签名的应用。在[添加您的密钥](https://reactnative.dev/docs/signed-apk-android)之前，请用 `npx react-native run-android --mode deviceTest` 试用该构建。',
    Limits: '限制',
    'React Native 0.81 or newer: on an older one the generated bridges stop compiling, with errors about `facebook::jsi::UUID` or `getRuntimeData`.':
        'React Native 0.81 或更高版本：在更旧的版本上，生成的桥接层会无法编译，并出现与 `facebook::jsi::UUID` 或 `getRuntimeData` 有关的错误。',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'iOS Simulator 构建仅支持 arm64，因此需要搭载 Apple 芯片的 Mac。',
    "A function newly imported from a library's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        '从库的头文件中新导入的函数，要等到下一次原生构建之后才能使用；在此之前，调用会以 `... is not bound in the native module` 失败。',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) 和 [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) 是完整的应用。',
};
