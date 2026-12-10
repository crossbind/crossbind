// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Chinese (China), keyed by its English.
export default {
    Configuration: '配置',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'crossbind.config.js 中可以声明的一切，以及其中的路径如何解析。',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` 位于项目根目录，用于配置构建。运行时选项则传给 `initNative(opts)`。大多数项目只需要下面这几行。',
    'The minimum': '最简配置',
    'Always set paths.config': '务必设置 paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        '相对路径以这个文件为基准解析。没有它，从其他文件夹启动的构建会到错误的位置寻找你的源码。',
    'Identity and extensions': '标识与扩展',
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        '决定输出的名称（`lib<name>.a` 和 `<name>.xcframework`），以及浏览器中的文件夹 `/opfs/<name>/` 和 `/memfs/<name>/`。',
    'your package name, else `crossbindsample`': '你的包名，没有时为 `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        '库、包来源、语言和应用的扩展，每一项都是其包的 `crossbind.extension.js` 以选项调用的结果，由 `crossbind add` 安装并列出。库自己的库会随之而来，多线程的库会让你的构建成为 `mt`（[线程与 worker](/guide/threads/#mt)）。`cpp({ … })` 绑定你自己的 C 和 C++ 头文件（[见下文](#cpp)），`cargo({ … })` 写的是 `cargo:` 导入的 crate，`conan({ … })` 写的是 `conan:` 导入的包：参见 [Rust](/guide/rust/) 和 [Conan](/guide/conan/)。扩展也可以直接写在配置中，写成包的 `crossbind.extension.js` 所给出的那种结构的对象（[描述符与角色](/reference/extension-api/descriptor/)）。',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        '项目按名称排除的库和扩展：依赖图本会链接的库、依赖图带来的扩展，或应用自带的 crossbind 扩展之一（例如 `menu`），连同页面对它的调用、它的命令、商店和安装程序。如果某个应用选项由被排除的扩展读取，构建会停止。只在被构建的项目中读取。',
    none: '无',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "项目以不同于配方的方式从源码构建的库，按名称列出，使用配方的键，例如 `zlib: { rebuild: true }` 或 `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`：参见[从源码重新构建](/guide/prebuilt-libraries/#rebuild)和[自定义构建](/guide/customizing-a-build/)。库作者未包含的 feature 也写在这里，例如 `gdal: { features: { gpsbabel: { getBuildParams } } }`，项目再在 gdal 的调用中开启它。只在被构建的项目中读取：在库自己的构建中，修改依赖的设置会被报告，并让 npm 在发布前运行的构建停止。",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` 会安装扩展并把它列入 `extensions`；对于库，它还会安装项目各目标的平台包。扩展带来的扩展会随之而来，它们与这个列表构成一个依赖图，其规则见[依赖图](/reference/extension-api/libraries/#the-graph)。',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "库的 feature 是它的可选部分：用列表开启它们，例如 `gdal({ features: ['jpeg2000'] })`，用 `{ curl: false }` 关闭某一个。如果预编译版本缺少依赖图所要求的内容，会按所有声明者的要求从源码构建一次。",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "包来源以其调用的参数接收它的包：`conan` 接受版本、Conan 范围（例如 `'[>=1.3 <2]'`）或 `{ version, options }`，`cargo` 接受版本或 `{ version, features, defaultFeatures }`，并会带上 `rust`。库或扩展以同样的方式声明自己的包，每个来源会合并交给它的内容，两者冲突时由项目决定。未声明的 `conan:` 或 `cargo:` 导入会让构建停止。它们的选项：[conan()](/reference/extension-options/conan/) 和 [rust() 与 cargo()](/reference/extension-options/rust/)。",
    Paths: '路径',
    'Always `import.meta.url`.': '始终为 `import.meta.url`。',
    'The project root.': '项目根目录。',
    'the folder of `config`, else the current folder': '`config` 所在的文件夹，没有时为当前文件夹',
    'A root above the project, for a monorepo (see below).': '项目之上的根目录，用于 monorepo（见下文）。',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'C++ 源码的根目录，**是一个数组**。它们的顺序决定 include 的优先级。除非 `cpp()` 的 `paths` 另有指定，它会在这里查找头文件和 SWIG 模块。',
    'The build cache.': '构建缓存。',
    'The staging folder.': '暂存文件夹。',
    'Where the built files go.': '构建出的文件存放的位置。',
    'the same as `build`': '与 `build` 相同',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.': '`CMakeLists.txt` 的路径。只有在你的目录结构不同时才需要设置它。',
    'They resolve in this order:': '它们按以下顺序解析：',
    'With `paths.config`, `paths.project` defaults to its folder.': '设置了 `paths.config` 时，`paths.project` 默认为其所在的文件夹。',
    'A `paths.project` given resolves to an absolute path.': '给出的 `paths.project` 会解析为绝对路径。',
    'With neither, the project is the current folder.': '两者都没有时，项目就是当前文件夹。',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        '其他所有路径（`base`、`cache`、`build`、`output`、`native` 和 `cmake`）随后都基于 `paths.project` 解析。',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker 看不到项目文件夹以上的任何内容。在 monorepo 中，请把 `base` 指向仓库根目录：',
    'C and C++ headers': 'C 和 C++ 头文件',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        '你自己的头文件通过 `@crossbind/extension-cpp` 中的 `cpp` 暴露给 JavaScript，`crossbind add @crossbind/extension-cpp` 会安装并列出它。附带头文件的库会自行带上它，因此只导入其库的头文件的项目无需再列出任何东西。它的设置就是调用它时传入的选项：',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) 列出了每个选项及其默认值。',
    Target: '目标',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` 用于缩小构建范围。大多数项目只设置 `runtime`：`'st'`（默认）或 `'mt'`。`mt` 对托管环境的要求更高；参见[线程与 worker](/guide/threads/)。",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'` 表示单线程，`'mt'` 表示多线程 wasm，后者在浏览器的生产环境中需要 `SharedArrayBuffer`，因而需要 COOP/COEP 标头（[线程与 worker](/guide/threads/)）。`extensions` 中只要有一个库是 `'mt'`，它就会成为 `'mt'`。",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "构建生成的二进制文件：`'browser'`、`'edge'`、`'node'`、`'native'`、`'wasi'`、`'http'` 或 `'app'`。通常不设置：打包工具插件会自行选择，在命令行上则由 `-e` 选择一个或多个，并优先于这里的设置。两者都没有时，`crossbind build` 只在 `<paths.output>/prebuilt/<target>/` 中生成静态归档。`'node'` 在 `-p wasm` 下是 wasm 模块，在 `-p darwin`、`linux`、`linuxmusl` 或 `win32` 下是 Node-API 插件，`'native'` 在这四个平台上是可执行文件。在 `-p wasi` 下，`'wasi'` 是命令，`'http'` 是 wasi:http 服务组件（[可执行文件与 WASI](/guide/executables/)）。`'app'` 在 `-p darwin` 或 `linux` 下是应用的宿主，在 `-p ios` 下是 Xcode 项目，在 `-p android` 下是 Gradle 项目；在这里设置时，它还会让 Vite 插件的构建成为应用的构建（[应用](/guide/apps/)）。",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        '只针对部分目标的设置。当条目设置的每个字段（`platform`、`arch`、`runtime`、`buildType`、`runtimeEnv`）都与目标匹配时，该条目才会生效。',
    'An entry applies where each of these it sets matches:': '条目在它所设置的每一项都匹配时生效：',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`、`'wasi'`、`'android'`、`'ios'`、`'darwin'`、`'linux'`、`'linuxmusl'` 或 `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`、`'wasm64'`、`'arm64-v8a'`、`'x86_64'`、`'iphoneos'`、`'iphonesimulator'`、`'arm64'` 或 `'x64'`",
    "`'st'` or `'mt'`": "`'st'` 或 `'mt'`",
    "`'release'` or `'debug'`": "`'release'` 或 `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`、`'node'` 或 `'edge'`",
    'And its `specs`:': '以及它的 `specs`：',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        '用于 crossbind 自行编译的源码的编译器标志（[覆盖点](/reference/config/overrides/)）。',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'emcc 的 `-s` 和 `-O` 标志，仅限 wasm。它们排在默认的 `-O3` 之后，因此 `-Oz` 或 `-Os` 会生效。',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "添加到 wasi 命令链接中的标志，仅限 `'wasi'` 平台（[可执行文件与 WASI](/guide/executables/)）。",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "插件、可执行文件或应用的原生链接所需的系统库，适用于除 `'wasm'` 和 `'wasi'` 以外的所有平台。各依赖的标志会累加。",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        '运行中模块的环境变量。值可以是 `(state, target)` 的函数，应用的值优先于依赖的值。',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "打包进 `.data` 预加载的数据文件，例如 `{ 'src-dir': 'dest-dir' }`。",
    '`.a` names left off the link line.': '从链接命令行中去掉的 `.a` 名称。',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "在 `'wasi'` 平台上，`env` 和 `data` 也是 `-bin` 命令的运行器的运行时约定：数据文件夹会成为 `--dir` 预打开目录，`env` 会成为客体（guest）的环境，其中 `_CROSSBIND_DATA_PATH_` 代表挂载的 `/data`。",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        '它最常见的用途是发布数据文件，这部分有专门的页面：[数据文件](/guide/data-files/)。',
    App: '应用',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`extensions` 中的 `app()` 以其选项描述一个应用（`target: { runtimeEnv: 'app' }`）：它的名称、id、图标和窗口，打开它的链接，以及它对设备说明的理由。[应用设置](/reference/app/window/)列出了每个选项。`extensions` 也会列出应用的其他扩展，每个都以其选项调用，例如 `updater({ url, publicKey })`。",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        '传给 `app()` 的选项如果 crossbind 和配置中列出的扩展都不读取，构建就会停止。',
    Export: '导出',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` 只在你发布包时才有意义：它描述包的使用者会得到什么。',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "C 和 C++ 用 `'cmake'`。Rust crate 则在其 `extensions` 中列出 `rust({ crate: '.' })`（[发布包](/guide/publishing-a-library/#rust)）。",
    'The `.a` basenames the build makes, one per entry.': '构建生成的 `.a` 文件的基本名称，每个条目一个。',
    'The include and library folder names inside `dist`.': '`dist` 中 include 文件夹和库文件夹的名称。',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        '默认情况下，只有生成的桥接层归档会被整体链接，其他每个归档都会被裁剪到桥接层用到的部分。`true` 会整体链接每个归档：在应用中，这就是旧的布局；在包自己的配置中，则用于那些通过静态初始化器自行注册、绝不能被丢弃的成员。',
    'A library of its own C++:': '一个包含自己 C++ 代码的库：',
    'TypeScript output': 'TypeScript 输出',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` 按绑定的原样生成类型。`'promise'` 会把每个生成的返回类型包装在 `Promise<...>` 中，用于以 `initNative({ useWorker: true })` 运行的应用或其他异步桥接层，在这些情况下每个调用都会稍后才解析。无论哪种方式，构造函数的类型都保持为同步：请写 `await new X(...)`，它在同步运行环境中不起任何作用，在 worker 下则是必需的（[TypeScript](/reference/js/typescript/)）。",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        '面向包作者：为公开头文件生成一个 `.d.ts`，并设置好 `package.json`，这样 `<pkg>/<any>.h` 的导入就有了类型。',
    'The rest': '其他',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'C 和 C++ 源文件的扩展名；头文件和 SWIG 模块的扩展名由 cpp 决定（[见上文](#cpp)）。',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        '不要在这里设置：构建钩子位于 [crossbind.build.js](/reference/config/crossbind-build/) 中，它会被合并进来。',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        '覆盖判断目标是否启用的检查，该检查默认看目标的输出是否存在。',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "已发布包的源码所在的 git 标签，LGPL 库的重新链接步骤会以 `{repository}/tree/{tag}` 的形式链接到它。`{name}` 和 `{version}` 是包自己的；为每个版本打一次标签的项目写成 `'v{version}'`。仓库公开的地方必须存在该标签。",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        '把项目自己的 WASI 命令作为 npm 命令：`bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` 会把 `src/native` 的 `main()`（由 `crossbind build -p wasi -e wasi` 构建）变成 npm 命令 `wordfreq-wasi`。它需要 `paths: { output: \'dist\' }`，以及 `package.json` 中的 `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }`（[可执行文件与 WASI](/guide/executables/)）。',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        '本机设置（运行器、Xcode 团队、本地 wasi-sdk）位于 `~/.crossbind/config.json` 中，从不放在项目配置中。当有多个层级可以修改同一设置时，请使用最高的那一层：参见[覆盖点](/reference/config/overrides/)。',
    'Not in this file: runtime options': '不在这个文件中：运行时选项',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '在 `crossbind.config.js` 中写 `useWorker: true` 不会有任何效果。运行时选项要传给 `initNative`：',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        '所有选项都在 [Runtime API](/reference/js/init-native/#options) 中。对行为影响最大的是：[线程与 worker](/guide/threads/) 和[文件](/guide/files/)。',
};
