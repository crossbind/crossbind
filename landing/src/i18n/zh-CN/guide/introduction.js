// The guide's "Introduction" page (src/guide/pages/introduction.js) in Chinese (China), keyed by its English.
export default {
    Introduction: '简介',
    'What crossbind does, what one import buys you, and where the output runs.': 'crossbind 能做什么，一次导入能带来什么，以及输出在哪里运行。',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind 把 C++ 和 Rust 编译成 WebAssembly、Node-API 插件以及原生 iOS 和 Android 库，并以普通模块的形式交给 JavaScript。你导入一个头文件，绑定就从它生成。同样的源码还能构建成围绕你的页面的应用，以及不需要 JavaScript 的可执行文件。',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        '无需胶水代码，也无需第二套构建系统。头文件声明的一切（函数、类、继承、重载、vector、map、枚举）都会以相同的名称出现在 JavaScript 中。',
    'One import, no glue': '一次导入，无需胶水代码',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        '把你的 C++ 放在 `src/native` 中，然后从 JavaScript 导入头文件。调用一次 `initNative()`；它完成后，头文件声明的一切都可以调用。在浏览器中，模块默认在 Web Worker 中运行，因此调用会返回 Promise。',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust 的用法相同：导入应用中的 `.rs` 文件，或用 `cargo:` 导入 crates.io 上的 crate。参见 [Rust](/guide/rust/)。',
    'Libraries you do not have to build': '无需自己构建的库',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 个 C 和 C++ 库以 `@crossbind/extension-<name>` 的形式预编译发布：GDAL、OpenSSL、SQLite、GEOS、PROJ 等，均基于固定版本的上游源码构建。安装适合你平台的变体并导入它的头文件；只有你自己的代码、绑定和最终链接需要编译。',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        '一次 `initNative()` 即可覆盖你导入的所有头文件。更多内容见[预编译库](/guide/prebuilt-libraries/)；所有库都列在[库](/extensions/#libraries)页面中。',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        '同样的导入方式还能连接两个注册表：用 `cargo:` 导入 [crates.io](/guide/crates-io/) 上的 Rust crate，用 `conan:` 导入 [ConanCenter](/guide/conan/) 上的 C 或 C++ 包。',
    'Where the output runs': '输出在哪里运行',
    'What is produced': '产物',
    '[Browser](/guide/browser/)': '[浏览器](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler': 'WebAssembly 和 JavaScript 加载器，通过你的打包工具生成',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly，或原生 Node-API 插件',
    '[Edge](/guide/edge/)': '[边缘](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        '面向 Cloudflare Workers 的 WebAssembly，或 `wasi:http` 组件',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'Node-API 插件，在主进程中加载',
    '[Apps](/guide/apps/)': '[应用](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page': '围绕你的页面构建的 macOS、Linux、Windows、iOS 或 Android 应用',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': '通过 JSI 调用的原生 iOS 和 Android 代码，不使用 wasm',
    '[Executables](/guide/executables/)': '[可执行文件](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command': '面向 macOS、Linux 和 Windows 的原生程序，或 WASI 命令',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        '在这些平台之间，你的 JavaScript 保持不变，变化的只有构建目标。可执行文件和 `wasi:http` 组件无需 JavaScript 宿主即可运行。',
    'What ends up in your bundle': '什么会进入你的 bundle',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        '只有你导入的头文件所涉及的代码才会被链接进来：使用一个大型库中的两个函数，只需付出这两个函数的体积，而不是整个库。Android 是例外：它的构建会链接整个归档文件。',
    'What you can tune: [Performance and size](/guide/performance/).': '可调优的内容：[性能与体积](/guide/performance/)。',
    'Two ways to use it': '两种使用方式',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**自己编写 C++ 或 Rust。**你自己的源码放在 `src/native` 中，通过头文件导入。适合工作本就该在原生端完成的场景：一次调用完成整个处理流程。',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**从 JavaScript 调用预编译库。**导入包的头文件并调用它。这是最快的起步方式。',
    'Both use the same `initNative()` and mix freely in one project.': '两种方式使用同一个 `initNative()`，可以在一个项目中自由混用。',
    'Build time and run time': '构建时与运行时',
    'Two files and one call set crossbind up, each read at its own time:': 'crossbind 由两个文件和一个调用来设置，它们各自在不同的时间被读取：',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`，在构建时由 `crossbind build` 和打包工具的插件读取：构建什么、面向哪些平台、使用哪些扩展。每个项目都有一个：[crossbind.config.js](/reference/config/crossbind-config/)。',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`，在应用运行时调用：模块启动时使用的 worker、文件和环境。每个应用都会调用它：[initNative()](/reference/js/init-native/)。',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`，在构建时读取，只存在于封装 C 或 C++ 库的包中：[库配方](/reference/extension-api/libraries/)。',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "选项要写在读取它的地方：在 `crossbind.config.js` 中写 `useWorker: true` 不会有任何作用，因为它是 `initNative()` 的选项。另外，`useWorker` 和 `threading: 'mt'` 是相互独立的选择：可以有 worker 而没有线程，也可以有线程而没有 worker。",
    'Why crossbind': '为什么选择 crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        '在头文件导入的背后，crossbind 为 JavaScript 运行环境分发原生库：带版本的包、按目标构建的二进制文件、它们的依赖、构建配方和运行时适配器。',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**按目标分发。**一个包系列包含 WebAssembly、iOS、Android、桌面端和 WASI 变体，每次构建只取用对应目标的那一个。',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**原生依赖解析。**包会声明自己的原生依赖，因此能以正确的顺序构建和链接。',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**可复现的包约定。**库配方固定了上游版本、源码哈希和许可证。',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**无需手写绑定胶水代码。**函数、类、枚举、容器和标准库类型都直接根据你已有的头文件绑定。',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ 和 Rust。**以同样的方式导入你自己的源码、`cargo:` crate 或原生包。',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**官方集成与库。**打包工具插件只重新构建发生变化的部分，预编译的库带来 GDAL、SQLite、OpenSSL、GEOS、PROJ 等库。',
    'When you may not need it': '何时可能不需要它',
    'A narrower problem may have a simpler answer:': '更具体的问题可能有更简单的解决办法：',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        '如果 Node.js 项目的 Node-API 包已经能满足需要，就可以继续使用它们：仅仅因为 crossbind 有对应的库，并不是替换它们的理由。',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'Electron 应用可以继续使用 Electron，并通过 crossbind 在主进程中以 Node-API 插件的形式使用 C++（[Electron](/guide/electron/)）。crossbind 应用在系统的 webview 中运行页面，其中没有 Node.js。',
    'A small C module for the browser alone may need only Emscripten.': '只用于浏览器的小型 C 模块可能只需要 Emscripten。',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        '让应用调用一个服务，可能比把大型原生库发布到每个客户端更简单。',
    'Limits worth knowing': '值得了解的限制',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        '浏览器中的 OPFS 需要 `useWorker: true`：浏览器只在 worker 中提供同步文件访问。',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "浏览器多线程构建（`runtime: 'mt'`）在生产环境中需要 COOP/COEP 标头。线程池默认有两个 worker，大小可以配置。",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Cloudflare Workers 等边缘运行环境以单线程运行，使用内存文件系统：没有 worker，也没有 OPFS。',
    'Android builds link whole archives: unused code is not dropped there.': 'Android 构建会链接整个归档文件：未使用的代码不会被剔除。',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'iOS 和 macOS 构建需要在 Mac 上安装 Xcode，iOS 还需要 CocoaPods。为这些平台构建 Rust 需要本地的 cargo。WASI 命令需要 PATH 中有 wasmtime。',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'crossbind 不做笼统的性能保证：速度取决于工作负载、运行环境以及跨越原生边界的数据，而经 JIT 编译的 JavaScript 中手写的循环，可以与 Wasm 中的相同算法不相上下。[已发布的对比](/compare/)附有测量方法和原始数据。',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 尚处于 beta 阶段：在第一个稳定版发布之前，预发布版本不提供兼容性保证。',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        '所有选项和默认值都在[配置](/reference/config/crossbind-config/)、[Runtime API](/reference/js/init-native/) 和 [CLI](/reference/cli/) 中。',
    'Where to next': '接下来',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[快速开始](/guide/quick-start/)：从空文件夹到运行中的应用。',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[教程](/tutorial/)：在浏览器中运行的简短步骤，无需安装任何东西。',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.': '[C++](/guide/cpp/)：头文件要遵循的规则，以及类型对照表。',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[故障排除](/guide/troubleshooting/)：最常见的错误及其修复方法。',
    Guide: '指南',
    Platform: '平台',
};
