// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Chinese (China), keyed by its English.
export default {
    'How it works': '工作原理',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.': '构建时会运行什么：目标、桥接层、工具链边界和缓存。',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        '你从不需要自己调用编译器，所以了解一次 crossbind 构建做了什么会很有帮助：从 `crossbind build` 一直到你的打包工具取用的文件。',
    'The pipeline': '流水线',
    '**Config.** `crossbind.config.js` is read and merged with `crossbind.build.js` (packages only) and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**配置。**读取 `crossbind.config.js`，并与 `crossbind.build.js`（仅限包）以及 `~/.crossbind/config.json` 中的本机设置合并。依赖的依赖也会被一并带入；只要其中任何一个是多线程的，项目就会以 `mt` 构建。',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, runtime, runtimeEnv, buildType}` combinations this machine can build.':
        '**目标。**CLI 选项会把目标矩阵缩小到本机可以构建的 `{platform, arch, runtime, runtimeEnv, buildType}` 组合。',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**库。**对于每个目标，你的 C++ 会用 CMake 或 configure 编译成静态库：wasm、Android 和 WASI 在 Docker 中编译，iOS 通过 Xcode 编译。',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**桥接层。**每个导入的头文件都会变成一个注册其绑定的桥接源文件；正是它让类和函数出现在 JavaScript 中。',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and the iOS slices become an xcframework.":
        '**链接。**归档被链接进 wasm 模块或 WASI 命令，Rust crate 的归档被放到暂存位置，iOS 的各个切片则组成一个 xcframework。',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**加载器。**适用于该运行环境的 JavaScript 加载器会写在二进制文件旁边。',
    'Targets are the unit of work': '目标是工作单元',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        '配置之后的一切都按目标进行，而且每个文件名中都包含目标：`myapp-wasm-wasm32-st-release.browser.js` 依次表示平台、架构、运行时、构建类型和运行环境。因此 `st` 和 `mt` 构建不会被混淆，在一个 bundle 中混用它们会明确地报错。',
    'The JavaScript runtime layer': 'JavaScript 运行时层',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        '加载器由一个核心和针对每种环境的小型适配器组成：如何找到文件（浏览器中通过 URL，Node.js 和边缘运行环境中通过文件系统）、浏览器中的 OPFS 和文件挂载，以及与 worker 之间的桥接。因此 `initNative()` 在任何地方的行为都相同。',
    'Where the toolchain lives': '工具链在哪里',
    Target: '目标',
    'Runs in': '运行位置',
    Needs: '需要',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': '按摘要固定的 Docker 镜像',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker，或配置后使用本地 wasi-sdk',
    'Docker or wasi-sdk 34+': 'Docker 或 wasi-sdk 34+',
    iOS: 'iOS',
    'the host': '主机',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS": '与平台镜像并列的 Rust 工具镜像；iOS 和 macOS 用主机',
    'Docker; on a Mac, the cargo toolchain': 'Docker；在 Mac 上用 cargo 工具链',
    'Docker sees nothing above the project folder; in a monorepo, set `paths.base` ([Configuration](/reference/config/crossbind-config/#paths)).':
        'Docker 看不到项目文件夹以上的任何内容；在 monorepo 中，请设置 `paths.base`（[配置](/reference/config/crossbind-config/#paths)）。',
    'Cache and rebuilds': '缓存与重新构建',
    Path: '路径',
    'What it holds': '内容',
    'Safe to delete': '可否安全删除',
    'build cache: CMake output, generated bridges, generated types': '构建缓存：CMake 输出、生成的桥接层、生成的类型',
    'yes; the next build remakes it': '可以；下次构建会重新生成',
    'the static library and headers other packages link against': '供其他包链接的静态库和头文件',
    'yes, but dependents must rebuild': '可以，但依赖它的包必须重新构建',
    'what your app loads': '你的应用加载的内容',
    yes: '可以',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        '如果输出比源码更新，构建就会被跳过。在开发模式下，打包工具插件会在 `.h` 或 `.cpp` 发生变化时重新构建。',
    'When a change is not picked up': '当修改没有生效时',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `paths.native` does not point where you think it does.':
        '请先重启开发服务器。构建产物过时，几乎总是意味着源码比输出更旧，或者 `paths.native` 并没有指向你以为的位置。',
    'The override hierarchy': '覆盖层级',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        '要改变构建的行为，请使用能达到目的的**最高**层：层级越高，你需要自己负责的构建部分就越少。',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        '缩小要构建的目标范围：`target.{platform, arch, runtime, buildType}`。',
    'Per-target flags and data, declaratively: `targetSpecs[].specs.{cmake.compileOptions, binary.emccFlags, env, data, ignoreLibName, binary.wasiFlags}`.':
        '以声明方式设置每个目标的选项和数据：`targetSpecs[].specs.{cmake.compileOptions, binary.emccFlags, env, data, ignoreLibName, binary.wasiFlags}`。',
    'Project-wide: `extensions`, `overrides`, `without`, `functions.isEnabled`, `paths.cmake`.':
        '整个项目：`extensions`、`overrides`、`without`、`functions.isEnabled`、`paths.cmake`。',
    'Package authoring: `crossbind.build.js` hooks - source fetch, patches, build parameters, extra libs.':
        '包的编写：`crossbind.build.js` 钩子——获取源码、补丁、构建参数、额外的库。',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        '本机范围：`~/.crossbind/config.json`（运行器、Xcode 团队、本地 wasi-sdk）。',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        '第一到第三层见[配置](/reference/config/crossbind-config/)，第四层见[发布包](/guide/publishing-a-library/#build-hooks)。所有层级的完整说明：[覆盖点](/reference/config/overrides/)。',
};
