// The guide's "React Native" page (src/guide/pages/react-native.js) in Chinese (China), keyed by its English.
export default {
    'React Native': 'React Native',
    'Call C++ from React Native and Expo apps over JSI: install, Metro, iOS, Android and Expo.':
        '通过 JSI 在 React Native 和 Expo 应用中调用 C++：安装、Metro、iOS、Android 和 Expo。',
    "On Android and iOS your C++ compiles to native libraries inside the app's Gradle and Xcode builds, and JavaScript calls them over JSI, with no WebAssembly. You import a header from a component, as on the web, and call it after `initNative()`.":
        '在 Android 和 iOS 上，你的 C++ 会在应用的 Gradle 和 Xcode 构建中编译成原生库，JavaScript 通过 JSI 调用它们，不使用 WebAssembly。与 Web 上一样，你在组件中导入头文件，并在 `initNative()` 之后调用它。',
    'Set up': '设置',
    'Install the runtime packages as dependencies, so React Native autolinks them, and `crossbind` as a dev dependency.':
        '把运行时包安装为依赖，以便 React Native 自动链接它们；把 `crossbind` 安装为开发依赖。',
    'Android builds need Docker or a [remote runner](/guide/remote-builds/); iOS builds run on the Mac. Both need the mobile tools in [Prerequisites](/guide/quick-start/#prerequisites). Add a `crossbind.config.mjs` at the project root; `crossbind add @crossbind/port-zlib` installs a port with its `-android` and `-ios` packages and lists it:':
        'Android 构建需要 Docker 或[远程运行器](/guide/remote-builds/)；iOS 构建在 Mac 上运行。两者都需要[前提条件](/guide/quick-start/#prerequisites)中的移动端工具。在项目根目录添加 `crossbind.config.mjs`；`crossbind add @crossbind/port-zlib` 会连同 `-android` 和 `-ios` 包一起安装 port 并把它列出：',
    'Your C++ goes in `src/native`. Import its header from a component and call it once `initNative()` resolves (`Native` is a class in `src/native/native.h`):':
        '你的 C++ 代码放在 `src/native` 中。在组件中导入它的头文件，并在 `initNative()` 完成后调用它（`Native` 是 `src/native/native.h` 中的一个类）：',
    'To start from a template instead: `{create} -- my-app Mobile "React Native" "Native CLI"`, or `Expo` as the last argument.':
        '如果想从模板开始：`{create} -- my-app Mobile "React Native" "Native CLI"`，或把最后一个参数换成 `Expo`。',
    Metro: 'Metro',
    '`crossbind()` turns header, `.i` and `.rs` imports into JavaScript modules and writes the C++ bridge for each header while Metro bundles. Metro has no plugin list, so it wraps the config, as the outermost wrapper:':
        '在 Metro 打包时，`crossbind()` 会把头文件、`.i` 和 `.rs` 导入转换成 JavaScript 模块，并为每个头文件生成 C++ 桥接层。Metro 没有插件列表，因此由它作为最外层来包装配置：',
    'A config of your own merges inside it: `crossbind(mergeConfig(getDefaultConfig(__dirname), config))`. In a monorepo, also add the workspace root to `watchFolders`, or Metro cannot resolve the workspace packages.':
        '你自己的配置在它内部合并：`crossbind(mergeConfig(getDefaultConfig(__dirname), config))`。在 monorepo 中，还要把工作空间根目录添加到 `watchFolders`，否则 Metro 无法解析工作空间中的包。',
    iOS: 'iOS',
    'iOS libraries build on the Mac itself, with the Xcode at `/Applications/Xcode.app`, for iOS 15.1 and later. Install the pods, then run the app:':
        'iOS 库直接在 Mac 上用 `/Applications/Xcode.app` 中的 Xcode 构建，支持 iOS 15.1 及更高版本。安装 pod，然后运行应用：',
    '`pod install` compiles your C++ into the `react-native-crossbind` pod, and a `crossbind` build phase rebuilds what changed before every Xcode build. Run `pod install` again when `conan({ … })` changes.':
        '`pod install` 会把你的 C++ 编译进 `react-native-crossbind` pod，而 `crossbind` 构建阶段会在每次 Xcode 构建之前重新构建发生变化的部分。`conan({ … })` 变化时，请重新运行 `pod install`。',
    'Xcode cannot find Node.js': 'Xcode 找不到 Node.js',
    "The `crossbind` build phase runs `node` by name, from Xcode's environment rather than your shell's. If it is not found there, link it once: `ln -s $(which node) /usr/local/bin/node`.":
        '`crossbind` 构建阶段按名称运行 `node`，使用的是 Xcode 的环境，而不是你的 shell 环境。如果在那里找不到它，请链接一次：`ln -s $(which node) /usr/local/bin/node`。',
    Android: 'Android',
    'There is no separate step: `npm run android` builds the bridges and your C++ inside Gradle.':
        '没有单独的步骤：`npm run android` 会在 Gradle 中构建桥接层和你的 C++。',
    "ABIs: `arm64-v8a` and `x86_64`, narrowed to the app's `reactNativeArchitectures`.":
        'ABI：`arm64-v8a` 和 `x86_64`，并按应用的 `reactNativeArchitectures` 缩小范围。',
    "CMake 3.28 or newer, which the extension's CMake script requires.": 'CMake 3.28 或更新版本，这是扩展的 CMake 脚本所要求的。',
    "Your C++ compiles with the app's NDK at its `minSdkVersion`, 24 when the app sets none. The port libraries come prebuilt from crossbind's Android image, built against API level 33.":
        '你的 C++ 使用应用的 NDK，按应用的 `minSdkVersion` 编译；应用未设置时为 24。port 库来自 crossbind 的 Android 镜像，已针对 API 级别 33 预编译。',
    Expo: 'Expo',
    "Expo Go cannot load your C++, so the app needs native projects of its own, which `expo prebuild` generates. Install the same packages as above, add `crossbind` to `app.json`'s plugins and list the React Native extension in `crossbind.config.mjs` before prebuilding; `crossbind add @crossbind/extension-react-native` installs and lists it in one step.":
        'Expo Go 无法加载你的 C++，因此应用需要自己的原生项目，由 `expo prebuild` 生成。在执行 prebuild 之前，安装与上文相同的包，把 `crossbind` 添加到 `app.json` 的插件中，并在 `crossbind.config.mjs` 中列出 React Native 扩展；`crossbind add @crossbind/extension-react-native` 可以一步完成安装和列出。',
    "During prebuild the extension sets up the iOS project for crossbind: arm64 simulators only, iOS 15.1 at least, and the UIScene lifecycle iOS 27 requires. Wrap Expo's own Metro config the same way:":
        '在 prebuild 期间，扩展会为 crossbind 设置 iOS 项目：仅限 arm64 模拟器、最低 iOS 15.1，以及 iOS 27 要求的 UIScene 生命周期。用同样的方式包装 Expo 自己的 Metro 配置：',
    "Expo's web build compiles the same imports to WebAssembly, single-threaded unless `target.runtime` is `'mt'`, which needs COOP/COEP headers from the host. With `react-native-web` installed, Expo's own commands do it all: `crossbind()` stages the web dependencies as Metro starts, and Expo's export carries the compiled module.":
        "Expo 的 Web 构建会把同样的导入编译成 WebAssembly，默认为单线程；若 `target.runtime` 为 `'mt'`，则需要托管服务器发送 COOP/COEP 标头。安装了 `react-native-web` 后，Expo 自己的命令就能完成全部工作：`crossbind()` 会在 Metro 启动时准备好 Web 依赖，Expo 的导出结果中也会带上编译好的模块。",
    'Threads and files': '线程与文件',
    "Android and iOS builds are always multithreaded with the device's own threads: no headers are needed, and `useWorker` does not apply. `target.runtime` changes only the Expo web build.":
        'Android 和 iOS 构建始终使用设备自身的线程实现多线程：不需要任何标头，`useWorker` 也不适用。`target.runtime` 只影响 Expo 的 Web 构建。',
    "C++ opens real files in the app's sandbox; there are no `/opfs` or `/memfs` mounts.":
        'C++ 打开的是应用沙盒中的真实文件；没有 `/opfs` 或 `/memfs` 挂载点。',
    'Release builds': '发布构建',
    "The C++ compiles inside the app's own build, so a release build needs no extra step:":
        'C++ 在应用自身的构建中编译，因此发布构建不需要额外的步骤：',
    Limits: '限制',
    'React Native 0.81 or newer.': 'React Native 0.81 或更新版本。',
    'iOS simulator builds are arm64 only, so they need an Apple silicon Mac.':
        'iOS 模拟器构建仅支持 arm64，因此需要搭载 Apple 芯片的 Mac。',
    "A function newly imported from a port's header works only after the next native build; until then the call fails with `... is not bound in the native module`.":
        '从 port 头文件中新导入的函数，要等到下一次原生构建之后才能使用；在此之前，调用会以 `... is not bound in the native module` 失败。',
    '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) and [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) are complete apps.':
        '[examples/mobile-reactnative-cli](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-cli) 和 [examples/mobile-reactnative-expo](https://github.com/crossbind/crossbind/tree/main/examples/mobile-reactnative-expo) 是完整的应用。',
};
