// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Chinese (China), keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        '用 cargo: 前缀把 crates.io 上的 Rust crate 导入 JavaScript，无需编写 Rust。',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        '在 `crossbind.config.js` 的 `cargo({ … })` 中声明一个 crate，并用 `cargo:` 前缀导入它。crossbind 会读取 crate 的源码并生成桥接层：你既不用写 Rust，也不用写胶水代码。',
    'What you need': '所需环境',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        '与 [Rust](/guide/rust/#setup) 相同：使用默认的 Docker 运行器时，只有 iOS 和 macOS 构建才需要在你的机器上安装 Rust。首次构建某个 crate 时需要联网访问 crates.io。',
    'Declare the crate': '声明 crate',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo` 会安装 cargo（它会带来 Rust）并把它列出。在它的调用中声明 crate：键是 crate 名；值是版本要求，写法与 `Cargo.toml` 相同，或者是 `{ version, features, defaultFeatures }`。',
    'Import it': '导入',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        '与 `node:` 一样，这个前缀把 crate 与同名的 npm 包区分开。一次 `initNative()` 即可绑定所有模块。导入 `cargo({ … })` 中未声明的 crate 会导致构建失败。',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        '在浏览器中，模块默认在 worker 中运行，因此每次调用都会返回 Promise（[浏览器](/guide/browser/#runtime)）。不使用打包工具时，Node.js 通过 `crossbind build -e node` 生成的钩子解析 `cargo:` 导入（[Node.js](/guide/node/)）。',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        '两个 crate 可能导出相同的名称，例如 `semver::Version` 和 `uuid::Version`。请从各自的 `cargo:` 模块分别导入，并用 `as` 重命名；在 `initNative()` 解析得到的模块对象上，它们带有前缀名称。',
    'One module at a time': '一次一个模块',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        '把 API 放在模块中的 crate，需要一次导入一个公开模块，crate 与各级模块之间用 `/` 分隔。xxhash-rust 的根模块不导出任何内容：',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        '该模块从 crate 根开始的每一级都必须是公开的，并且已由你声明的 feature 启用；内联的 `mod x { ... }` 块无法导入。同一个 crate 的所有导入共享一个桥接层，因此无论通过哪个模块访问，同一个类型都是同一个 JavaScript 类。',
    'Through your own .rs file': '通过你自己的 .rs 文件',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        '声明过的 crate 同时也是 `src/native` 中 `.rs` 文件的依赖。若要使用无法直接绑定的 API（例如泛型 API），请在它之上编写一层简单的 Rust 接口。参见 [Rust](/guide/rust/#local-rs)。',
    'What binds': '哪些内容会被绑定',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind 会根据你启用的 feature 读取 crate 自身的源码，沿着它的 `mod` 树、`pub use` 重导出以及在宏中声明的模块进行查找。被禁用的 feature 背后的项不会被绑定；只在部分目标上编译的项（`target_arch`、`target_os`）在所有平台上都会被略过，这样同一个桥接层才能在每个平台上构建。',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        '类型的映射方式与 [Rust](/guide/rust/#mapping) 页面相同。API 为泛型的 crate，或只重新导出其他 crate 的 crate，可能没有任何可绑定的内容；此时构建会发出警告。',
    'Where it builds': '可构建的平台',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'crate 会下载到所有项目共享的 `~/.crossbind/cache/cargo` 中，并可构建为：',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly，wasm32，`st` 和 `mt`。',
    'React Native on Android and iOS.': 'Android 和 iOS 上的 React Native。',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        '面向 macOS、Linux（glibc 和 musl）和 Windows 的 Node.js 插件。',
    'Versions and the lockfile': '版本与锁文件',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "该值会成为生成的 `Cargo.toml` 中这个 crate 的那一行，因此适用 Cargo 的规则：`'1'` 接受任何 1.x 版本，内联表中也可以使用 `features` 和 `default-features`。",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        '首次构建会在 `crossbind.config.js` 旁写入 `crossbind.cargo.lock`。它固定了构建所链接的每个 crate（包括依赖）：请提交它。之后的构建会遵循它；删除它即可重新解析所有版本。',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "每个 `cargo:` 导入的类型由 `.crossbind/rust-crates/types/` 下的环境模块声明 `declare module 'cargo:uuid'` 提供，`@crossbind/typescript-config` 已包含该目录。自行定义 `include` 的 tsconfig 会替换而不是追加这个列表，因此请在你的配置中保留该文件夹：",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "对于 worker 模式，请设置 `dts: 'promise'`；参见 [Runtime API](/reference/js/init-native/#types)。",
    Limits: '限制',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.': '不支持 WASI 构建：目前还没有 `wasm32-wasip3` 的 Rust target。',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        '在 React Native 中，Metro 在启动时扫描你的源码来获知 `cargo:<crate>/<module>` 导入，因此在运行时拼接出来的模块说明符，或写在应用之外某个包中的模块说明符，一开始会失败，要到下一次 Metro 启动时才会被找到。',
};
