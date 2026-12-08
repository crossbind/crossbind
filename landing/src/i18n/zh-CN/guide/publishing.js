// The guide's "Publishing packages" page (src/guide/pages/publishing.js) in Chinese (China), keyed by its English.
export default {
    'Publishing packages': '发布包',
    "Ship your own C, C++ or Rust to npm as prebuilt packages for every platform, the way crossbind's libraries are built.":
        '像构建 crossbind 的库那样，把你自己的 C、C++ 或 Rust 以面向各平台的预编译包发布到 npm。',
    'A crossbind package is an npm package that apps list in their `extensions`, by the function its `crossbind.extension.js` exports. You build it once per platform and publish the libraries; apps link them without compiling your code. Every `@crossbind/extension-<name>` package is made this way.':
        'crossbind 包是应用通过其 `crossbind.extension.js` 导出的函数列在 `extensions` 中的 npm 包。你为每个平台构建一次并发布这些库；应用无需编译你的代码就能链接它们。每个 `@crossbind/extension-<name>` 包都是这样做的。',
    'Package types': '包类型',
    "The default. Compiled libraries per platform under `dist/prebuilt/`, so the app compiles nothing of yours. crossbind's libraries are prebuilt, and so is what the rest of this page builds.":
        '默认类型。按平台编译好的库放在 `dist/prebuilt/` 下，因此应用无需编译你的任何代码。crossbind 的库都是预编译的，本页其余部分构建的也是预编译包。',
    "Your headers and sources, compiled in the app's own build.": '你的头文件和源码，在应用自己的构建中编译。',
    "Your own `CMakeLists.txt`, with `paths.output: '.'`: the app adds it with `add_subdirectory` and builds it. Name the library target after the `CROSSBIND_LIB_NAME` the app's build passes in, since only that target's `PUBLIC` include directories reach the app.":
        "你自己的 `CMakeLists.txt`，并设置 `paths.output: '.'`：应用用 `add_subdirectory` 添加并构建它。请以应用构建传入的 `CROSSBIND_LIB_NAME` 命名库目标，因为只有该目标的 `PUBLIC` include 目录才会传递给应用。",
    'A Rust crate built per platform; see [Rust crates](#rust).': '按平台构建的 Rust crate；参见 [Rust crate](#rust)。',
    'Each C++ type has a template: `{create} -- my-lib Library Prebuilt`, with `Source` or `CMake` in place of `Prebuilt`.':
        '每种 C++ 类型都有对应的模板：`{create} -- my-lib Library Prebuilt`，把 `Prebuilt` 换成 `Source` 或 `CMake` 即可。',
    'The package config': '包的配置',
    "`export.libName` lists the archives the package ships, one per library (`['ssl', 'crypto']` for OpenSSL); it defaults to `general.name`. `paths.output` is the folder you publish. `cpp()` installs the package's headers beside them, and `cpp({ types: true })` writes one declaration file for them and points `package.json`'s `types` at it, so imports of `mylib/<header>.h` get types. The other `export` fields are in [Configuration](/guide/configuration/#export).":
        "`export.libName` 列出包所附带的归档，每个库一个（OpenSSL 为 `['ssl', 'crypto']`）；默认为 `general.name`。`paths.output` 是你要发布的文件夹。`cpp()` 会把包的头文件安装在它们旁边，`cpp({ types: true })` 会为这些头文件生成一个声明文件，并让 `package.json` 的 `types` 指向它，这样 `mylib/<header>.h` 的导入就有了类型。其他 `export` 字段见[配置](/guide/configuration/#export)。",
    "A package's `targetSpecs` reach every app that depends on it: the `data` and `env` it declares ([Data files](/guide/assets/#packages)), and flags such as `binary.addonFlags` for a system library a Node.js addon must link, or `cmake.compileOptions` for a define your headers expect.":
        '包的 `targetSpecs` 会作用于每个依赖它的应用：它声明的 `data` 和 `env`（[数据文件](/guide/assets/#packages)），以及各种选项，例如用于 Node.js 插件必须链接的系统库的 `binary.addonFlags`，或用于你的头文件所需宏定义的 `cmake.compileOptions`。',
    'Beside it, `crossbind.extension.js` makes the package a library apps list: its name, the contract it is written for, the package each platform links, here the package itself, and cpp, which its headers need in the apps that list it.':
        '在它旁边，`crossbind.extension.js` 让这个包成为应用列出的库：库的名称、它所针对的契约、每个平台链接的包（这里就是这个包本身），以及列出它的应用中其头文件所需的 cpp。',
    'Point `package.json`\'s `crossbind.extension` at it, as `"crossbind": { "extension": "./crossbind.extension.js" }`, so `crossbind add mylib` finds it, and give the package the npm keyword `crossbind-extension`.':
        '把 `package.json` 的 `crossbind.extension` 指向它，例如 `"crossbind": { "extension": "./crossbind.extension.js" }`，这样 `crossbind add mylib` 就能找到它，并为包加上 npm 关键字 `crossbind-extension`。',
    'Build once per platform': '每个平台构建一次',
    'Without `-e`, `crossbind build` makes only the libraries, which is what a package publishes: static archives, and shared libraries on Android. Run it for each platform you support; iOS and macOS build on a Mac, the rest in the toolchain images:':
        '不带 `-e` 时，`crossbind build` 只生成库，这正是包要发布的内容：静态归档，在 Android 上则是共享库。为你支持的每个平台运行它；iOS 和 macOS 在 Mac 上构建，其余平台在工具链镜像中构建：',
    'Each target gets a folder named `<platform>-<arch>-<runtime>-<buildType>`:':
        '每个目标都会得到一个名为 `<platform>-<arch>-<runtime>-<buildType>` 的文件夹：',
    "`dist/prebuilt/CMakeLists.txt` is how an app's build finds your libraries, and an import path after your package name resolves in the target's `include/`. An iOS build also writes `<libName>.xcframework` at the package root, and a `.podspec` beside it when the package has none.":
        '应用的构建通过 `dist/prebuilt/CMakeLists.txt` 找到你的库，包名之后的导入路径会在目标的 `include/` 中解析。iOS 构建还会在包的根目录生成 `<libName>.xcframework`；如果包中没有 `.podspec`，还会在它旁边生成一个。',
    "Publish `dist/`, the xcframework and the podspec, and keep `.crossbind/` out, as the `.npmignore` of crossbind's libraries does. A `prepublishOnly` script that runs the build keeps `npm publish` from shipping stale libraries.":
        '发布 `dist/`、xcframework 和 podspec，并像 crossbind 库的 `.npmignore` 那样排除 `.crossbind/`。用一个运行构建的 `prepublishOnly` 脚本，可以避免 `npm publish` 发布过时的库。',
    'One package, or a family': '单个包，还是包系列',
    'One package can carry every platform, as [lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) does, but then every app downloads all of them. crossbind splits each of its libraries into a family instead: a meta package, `@crossbind/extension-zlib`, with the shared recipe and config and the `crossbind.extension.js` apps list, whose `library.platforms` names one package per platform (`-wasm`, `-android`, `-ios`, `-darwin`, `-linux`, `-linuxmusl`, `-win32`, `-wasi`), each depending on the meta package and built with its own `crossbind build -p <platform>`.':
        '一个包可以包含所有平台，[lib-prebuilt-matrix](https://github.com/crossbind/crossbind/tree/main/examples/lib-prebuilt-matrix) 就是这样做的，但这样每个应用都会下载全部平台。crossbind 则把每个库拆成一个包系列：元包 `@crossbind/extension-zlib` 包含共享的配方和配置，以及应用列出的 `crossbind.extension.js`，其 `library.platforms` 为每个平台指定一个包（`-wasm`、`-android`、`-ios`、`-darwin`、`-linux`、`-linuxmusl`、`-win32`、`-wasi`），每个包都依赖元包，并用各自的 `crossbind build -p <platform>` 构建。',
    "`general.alias` makes the variants one library to an app: every variant names the meta package there, so `@crossbind/extension-zlib/zlib.h` resolves to the variant the target links. The config of zlib's wasm variant comes down to:":
        '`general.alias` 让各变体在应用看来是同一个库：每个变体都在这里写上元包名，因此 `@crossbind/extension-zlib/zlib.h` 会解析到目标所链接的变体。zlib 的 wasm 变体配置归结为：',
    "zlib writes the shared part once, in the meta package's `mergeConfig.mjs`, and each variant's config calls it; each variant's `crossbind.build.js` is one line, `export { default } from '@crossbind/extension-zlib/build.mjs';`, re-exporting the recipe.":
        "zlib 把共享的部分写在元包的 `mergeConfig.mjs` 中，只写一次，每个变体的配置都调用它；每个变体的 `crossbind.build.js` 只有一行 `export { default } from '@crossbind/extension-zlib/build.mjs';`，用于重新导出配方。",
    "The meta package's `crossbind.extension.js` brings cpp with what SWIG needs to read zlib's headers: the public ones an app binds whole, and for a library whose headers are not self-contained the headers each needs first. They reach zlib's own headers alone ([C and C++ headers](/guide/configuration/#cpp)).":
        '元包的 `crossbind.extension.js` 会带上 cpp，以及 SWIG 读取 zlib 头文件所需的内容：应用完整暴露的公共头文件，以及对于头文件不自包含的库，每个头文件需要预先包含的头文件。这些只作用于 zlib 自己的头文件（[C 和 C++ 头文件](/guide/configuration/#cpp)）。',
    'Wrapping an upstream project': '封装上游项目',
    "To package a library you do not maintain, put a `crossbind.build.js` next to the config. `crossbind build` then downloads the tarball of the `nativeVersion` in `package.json`, checks its SHA-256, applies your patches and builds it with the upstream's own build system for each target. zlib's recipe, shortened:":
        '要打包一个不由你维护的库，请在配置文件旁放一个 `crossbind.build.js`。之后 `crossbind build` 会下载 `package.json` 中 `nativeVersion` 对应的 tarball，校验其 SHA-256，应用你的补丁，并为每个目标用上游自己的构建系统构建它。zlib 的配方（节选）：',
    'Name the upstream tarball and pin it; a different download refuses to build.': '指定上游 tarball 并固定它；下载到的内容不同时会拒绝构建。',
    "`'cmake'` (the default) or `'configure'` for autotools; `configureProgram` and `makePhases` adjust the two steps.":
        "`'cmake'`（默认）或用于 autotools 的 `'configure'`；`configureProgram` 和 `makePhases` 用于调整这两个步骤。",
    '`-D` flags or configure arguments, per target.': '`-D` 选项或 configure 参数，按目标设置。',
    '`CFLAGS`, `LDFLAGS` and the like for the upstream build, as a list or a function of the target.':
        '用于上游构建的 `CFLAGS`、`LDFLAGS` 等，可以是列表，也可以是以目标为参数的函数。',
    'Upstream fixes the pinned release lacks, as the diffs upstream published; one that no longer applies stops the build.':
        '固定版本中缺少的上游修复，以上游发布的 diff 形式提供；无法再应用的补丁会使构建停止。',
    "Patch the extracted source once, or each target's copy.": '修补解压后的源码一次，或修补每个目标的副本。',
    "Add a file to the source before the build, or ship one in each target's folder.":
        '在构建之前向源码添加文件，或在每个目标的文件夹中附带一个文件。',
    'Commands to run first, such as `autoreconf -fi`.': '需要先运行的命令，例如 `autoreconf -fi`。',
    'Link libraries the dependencies do not bring.': '链接依赖没有带来的库。',
    'Third-party code the upstream compiles in, per platform, so its license is listed and shipped.':
        '上游编译进来的第三方代码（按平台），以便列出并附带其许可证。',
    "The build already puts your native dependencies' include and library folders on `CFLAGS` and `LDFLAGS`; `depPaths.<libName>.header` and `.lib` name them per target for flags like GDAL's `-DZLIB_INCLUDE_DIR`. When a recipe builds a static library on Android, say so in the config with `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]`, as zlib does, so apps link the archive instead of looking for a `.so`. Every argument: [crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md).":
        "构建已经把原生依赖的 include 和库文件夹加入了 `CFLAGS` 和 `LDFLAGS`；`depPaths.<libName>.header` 和 `.lib` 按目标给出这些路径，用于 GDAL 的 `-DZLIB_INCLUDE_DIR` 这类选项。如果配方在 Android 上构建的是静态库，请像 zlib 那样在配置中用 `targetSpecs: [{ platform: 'android', specs: { libType: 'static' } }]` 说明，这样应用会链接该归档，而不是去找 `.so`。所有参数：[crossbind-build.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-build.md)。",
    'Native dependencies': '原生依赖',
    'A package that links another names it once, in the `dependencies` of its `package.json`, with the variant that matches its own (a `-wasm` package depends on `-wasm` packages). That installs it with your package, builds it before yours in a workspace, and is what crossbind links and puts on the include path: a dependency with a `crossbind.config.js` is a library it links. Its config names none.':
        '链接另一个包的包会在自己 `package.json` 的 `dependencies` 中列出它一次，并使用与自己相匹配的变体（`-wasm` 包依赖 `-wasm` 包）。这样它会与你的包一起安装，在 workspace 中先于你的包构建，crossbind 链接并加入 include 路径的也正是它：带有 `crossbind.config.js` 的依赖就是 crossbind 要链接的库。它的配置不列出任何库。',
    'Rust crates': 'Rust crate',
    "A Rust crate ships as one package for every platform. List `rust({ crate: '.' })` in its config's `extensions`, with the folder holding `Cargo.toml`, and `rust()` in its `crossbind.extension.js`'s `extensions`, so the apps that link it bind Rust. The crate stays plain Rust: crossbind generates the bindings from the public items of its `src/lib.rs`.":
        "Rust crate 以一个包发布到所有平台。在其配置的 `extensions` 中列出带有 `Cargo.toml` 所在文件夹的 `rust({ crate: '.' })`，并在其 `crossbind.extension.js` 的 `extensions` 中列出 `rust()`，这样链接它的应用就会绑定 Rust。crate 仍是普通的 Rust：crossbind 根据其 `src/lib.rs` 的公有项生成绑定。",
    "`crossbind build -p <platform>` builds the crate for each target and puts the static library in `dist/prebuilt/<target>/lib/`, like any prebuilt; `-p wasi` stops, as Rust has no WASI target yet. `crossbind add @crossbind/extension-rust` installs Rust's extension. `vectors` declares standalone `Vec<T>` classes of `i32`, `f64` or `bool`.":
        '`crossbind build -p <platform>` 会为每个目标构建 crate，并像任何预编译库一样把静态库放到 `dist/prebuilt/<target>/lib/` 中；`-p wasi` 会停止，因为 Rust 还没有 WASI 目标。`crossbind add @crossbind/extension-rust` 会安装 Rust 扩展。`vectors` 声明 `i32`、`f64` 或 `bool` 的独立 `Vec<T>` 类。',
    "Apps import the package by name, as in `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`, with types mapped as on the [Rust](/guide/rust/#mapping) page. An app that finds no prebuilt for its target, or one built against another embind-rs, builds it first, with the toolchain any Rust build needs ([Rust](/guide/rust/#setup)).":
        "应用按名称导入该包，例如 `import { initNative, RustyCounter } from '@crossbind/embind-rust-demo'`，类型映射与 [Rust](/guide/rust/#mapping) 页面相同。如果应用找不到适合其目标的预编译版本，或找到的版本是基于其他 embind-rs 构建的，它会先用任何 Rust 构建都需要的工具链构建该包（[Rust](/guide/rust/#setup)）。",
    Licenses: '许可证',
    "An app that ships your package takes on its license and those of everything linked in, so make that checkable, as crossbind's libraries do:":
        '发布你的包的应用，要承担它的许可证以及所有链接进来的内容的许可证，所以请像 crossbind 的库那样，让这些都可以核查：',
    'Pin the upstream source with `sha256` in the recipe. A mismatch refuses the build; without a pin the download is not checked.':
        '在配方中用 `sha256` 固定上游源码。不匹配时会拒绝构建；没有固定时，下载内容不会被校验。',
    "Ship the upstream license text as `LICENSE` in every package that carries binaries, and set the npm `license` field to the wrapped library's license as an SPDX expression.":
        '在每个带有二进制文件的包中以 `LICENSE` 附带上游许可证文本，并把 npm 的 `license` 字段设为被封装库的许可证（使用 SPDX 表达式）。',
    "In a family, record the upstream license once, in the meta package's `package.json` under `crossbind.upstream.license`: `declared`, `selected` for your pick of an `OR` expression, `files` and `copyright`. `crossbind licenses` reads it there; a package outside a family it lists from its `license` field and `LICENSE` file.":
        '在包系列中，只需在元包的 `package.json` 中的 `crossbind.upstream.license` 下记录一次上游许可证：`declared`、`selected`（你在 `OR` 表达式中所选的那一项）、`files` 和 `copyright`。`crossbind licenses` 会从那里读取；对于不属于包系列的包，它会根据其 `license` 字段和 `LICENSE` 文件列出。',
    'Declare third-party code the upstream compiles in under `bundled` in the recipe. The build copies its license texts to `dist/licenses/<name>/`, and `crossbind licenses --platform <platform>` lists it.':
        '在配方的 `bundled` 下声明上游编译进来的第三方代码。构建会把它们的许可证文本复制到 `dist/licenses/<name>/`，`crossbind licenses --platform <platform>` 会列出它们。',
    'Run `crossbind licenses --check` in each platform package before you publish. Apps then write notices and an SBOM for everything they link with `--notices` and `--sbom` ([CLI](/guide/cli/#licenses)).':
        '发布前，请在每个平台包中运行 `crossbind licenses --check`。之后，应用可以用 `--notices` 和 `--sbom` 为它们链接的所有内容生成许可声明和 SBOM（[CLI](/guide/cli/#licenses)）。',
};
