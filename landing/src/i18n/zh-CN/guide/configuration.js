// The guide's "Configuration" page (src/guide/pages/configuration.js) in Chinese (China), keyed by its English.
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
    'Identity and dependencies': '标识与依赖',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        '决定输出的名称（`lib<name>.a`）和浏览器中的文件夹 `/opfs/<name>/`。',
    'your package name': '你的包名',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        '其他包的配置，每个都从平台变体导入，例如 `@crossbind/port-*-wasm/crossbind.config.js`，你构建的每个平台各一个。它们自己的依赖也会一并带入，其中只要有一个是多线程的，你的构建就会变成 `mt`（[线程与 worker](/guide/threading/#mt)）。',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        '项目从 npm 之外获取的内容：`packages.cargo` 列出 `cargo:` 导入的 crate（crate 名称和 Cargo 依赖说明），`packages.conan` 列出 `conan:` 导入的包。参见 [Rust](/guide/rust/) 和 [Conan](/guide/conan/)。',
    Paths: '路径',
    'Always `import.meta.url`.': '始终为 `import.meta.url`。',
    'The project root.': '项目根目录。',
    'the folder of `config`': '`config` 所在的文件夹',
    'A root above the project, for a monorepo (see below).': '项目之上的根目录，用于 monorepo（见下文）。',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'C++ 源码的根目录，**是一个数组**。它们的顺序决定 include 的优先级。',
    'The build cache.': '构建缓存。',
    'The staging folder.': '暂存文件夹。',
    'Where the built files go.': '构建出的文件存放的位置。',
    'the same as `build`': '与 `build` 相同',
    'Set them only when your layout differs.': '只有在你的目录结构不同时才需要设置它们。',
    'derived from `native`': '由 `native` 推导',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker 看不到项目文件夹以上的任何内容。在 monorepo 中，请把 `base` 指向仓库根目录：',
    Target: '目标',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` 用于缩小构建范围。大多数项目只设置 `runtime`：`'st'`（默认）或 `'mt'`。`mt` 对托管环境的要求更高；参见[线程与 worker](/guide/threading/)。",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        '只针对部分目标的设置。当条目设置的每个字段（`platform`、`arch`、`runtime`、`buildType`、`runtimeEnv`）都与目标匹配时，该条目才会生效。',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        '它最常见的用途是发布数据文件，这部分有专门的页面：[数据文件](/guide/assets/)。',
    App: '应用',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "`app` 描述一个应用（`target: { runtimeEnv: 'app' }`）：它的名称、id、图标和窗口、可以打开它的链接、它使用设备时给出的理由，以及它的更新。[应用](/guide/apps/#config)列出了所有键。`extensions` 列出应用的扩展，每个扩展都来自其包中的 `crossbind.extension.js`。",
    Export: '导出',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` 只在你发布包时才有意义：它描述包的使用者会得到什么。',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "`'cmake'` 用于 C 和 C++，`'cargo'` 用于按平台构建的 Rust crate。",
    '`cargo` only: the folder that holds `Cargo.toml`.': '仅限 `cargo`：包含 `Cargo.toml` 的文件夹。',
    'The `.a` basenames the build makes, one per entry.': '构建生成的 `.a` 文件的基本名称，每个条目一个。',
    'The include and library folder names inside `dist`.': '`dist` 中 include 文件夹和库文件夹的名称。',
    'Extra `Vec<T>` classes to expose without touching the Rust source.': '无需改动 Rust 源码即可额外暴露的 `Vec<T>` 类。',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        '完整链接每个归档，而不是剔除未使用的代码。只有在成员通过静态初始化器自行注册时才使用它。',
    'TypeScript output': 'TypeScript 输出',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` 会把每个生成的返回类型包装成 `Promise<...>`，供 worker 模式使用。",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        '面向包作者：为公开头文件生成一个 `.d.ts`，并设置好 `package.json`，这样 `<pkg>/<any>.h` 的导入就有了类型。',
    'The rest': '其他',
    'Which file extensions count as headers, sources and SWIG modules.': '哪些文件扩展名被视为头文件、源文件和 SWIG 模块。',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        '不要在这里设置：构建钩子位于 `crossbind.build.js` 中，它会被合并进来。',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        '覆盖判断目标是否启用的检查，该检查默认看目标的输出是否存在。',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        '本机设置（运行器、Xcode 团队、本地 wasi-sdk）位于 `~/.crossbind/config.json` 中，从不放在项目配置中。当有多个层级可以修改同一设置时，请使用最高的那一层：参见[覆盖层级](/guide/architecture/#overrides)。',
    'Not in this file: runtime options': '不在这个文件中：运行时选项',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '在 `crossbind.config.js` 中写 `useWorker: true` 不会有任何效果。运行时选项要传给 `initNative`：',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        '所有选项都在 [Runtime API](/guide/runtime-api/#options) 中。对行为影响最大的是：[线程与 worker](/guide/threading/) 和[文件](/guide/filesystem/)。',
};
