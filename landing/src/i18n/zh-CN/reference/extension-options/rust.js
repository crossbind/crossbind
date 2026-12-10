// The reference's "rust() and cargo()" page (src/reference/pages/extension-options/rust.js) in Chinese (China), keyed by its English.
export default {
    'rust() and cargo()': 'rust() 与 cargo()',
    'The options of rust() and cargo(), crossbind.cargo.lock and the licenses of Rust builds.':
        'rust() 与 cargo() 的选项、crossbind.cargo.lock 以及 Rust 构建的许可证。',
    '`rust()` builds `.rs` files and Rust crates; `cargo()` gives a project the crates of crates.io. This page lists their options, the lock file and what a build reports of licenses.':
        '`rust()` 构建 `.rs` 文件和 Rust crate；`cargo()` 为项目提供 crates.io 上的 crate。本页列出它们的选项、锁文件，以及构建所报告的许可证信息。',
    Options: '选项',
    'Builds the `.rs` files under the native paths, each bound as it is. `cargo()` brings it.':
        '构建原生路径下的 `.rs` 文件，每个文件都按原样绑定。`cargo()` 会带来它。',
    "In a package's own `extensions`: makes the package a Rust crate's, `crate` being the folder of its `Cargo.toml`, as `'.'`. crossbind runs `cargo build --release --target <triple>` for each platform and stages the `.a` as any prebuilt's, and apps import the package by name, as a C++ package.":
        "在包自己的 `extensions` 中：让该包成为某个 Rust crate 的包，`crate` 是其 `Cargo.toml` 所在的文件夹，例如 `'.'`。crossbind 会为每个平台运行 `cargo build --release --target <triple>`，并像任何预编译库那样暂存 `.a`，应用则像使用 C++ 包那样按名称导入该包。",
    "The crates `cargo:` imports, by name: a requirement as `Cargo.toml` writes one, as text, `'1'` or `'>=1.2, <2'` (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`.":
        "`cargo:` 导入的 crate，按名称给出：以文本形式写出的版本要求，与 `Cargo.toml` 的写法相同，例如 `'1'` 或 `'>=1.2, <2'`（写成 `'0.10'`，而绝不能写成 `0.1`），或者 `{ version, features, defaultFeatures }`。",
    "A library or an extension may declare crates of its own the same way: each crate builds once, with the project's requirement where it declares the crate, else the highest one caret meets, and every feature any declarer turns on. An undeclared `cargo:` import fails the build.":
        '库或扩展也可以用同样的方式声明它自己的 crate：每个 crate 只构建一次；项目声明了该 crate 时使用项目的版本要求，否则使用 caret 范围所满足的最高版本，并启用任一声明者打开的每个 feature。未声明的 `cargo:` 导入会让构建失败。',
    'crossbind.cargo.lock': 'crossbind.cargo.lock',
    "The first build that links the app's Rust writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it and add crates it does not list yet; delete it to resolve every version again. It is not named `Cargo.lock`, which a package with a crate at its root already has.":
        '首次链接应用 Rust 代码的构建会在 `crossbind.config.js` 旁写入 `crossbind.cargo.lock`。它固定了构建所链接的每个 crate（包括依赖）：请提交它。之后的构建会遵循它，并添加其中尚未列出的 crate；删除它即可重新解析所有版本。它不叫 `Cargo.lock`，因为根目录下有 crate 的包已经有一个这样的文件了。',
    Licenses: '许可证',
    "`crossbind licenses --platform <platform>` lists what the build's Rust links on that platform, in its rows, `--notices`, `--sbom`, `--check` and the page's `crossbind/licenses` alike:":
        '`crossbind licenses --platform <platform>` 会列出构建中的 Rust 在该平台上链接的内容，在它的各行、`--notices`、`--sbom`、`--check` 以及页面的 `crossbind/licenses` 中都是如此：',
    'each crate the module links for its target, with its version, the license its manifest declares (an expression stays one: `MIT OR Apache-2.0`) and the texts of its own license files. A build dependency, a procedural macro and a development dependency only build it, and are not listed;':
        '模块为其目标链接的每个 crate，以及它的版本、其清单声明的许可证（表达式保持为表达式：`MIT OR Apache-2.0`）和它自己的许可证文件的文本。构建依赖、过程宏和开发依赖只参与构建，不会被列出；',
    "`rust-std`, Rust's standard library, with the notice its toolchain keeps of it and of each crate it carries (`COPYRIGHT-library.html`, kept as text) and the texts of the licenses that notice names.":
        '`rust-std`，即 Rust 的标准库，以及其工具链为它和它附带的每个 crate 保留的声明（`COPYRIGHT-library.html`，以文本形式保留），还有该声明中提到的许可证的文本。',
    "The build knows them where its cargo runs: cargo reports each unit it compiled for the target, and the build writes those crates beside the archive (`rust-licenses.json`, in a Rust package's prebuilt too), each with the texts of regular files inside the source cargo fetched for it, and of none outside it. The rows of `rust-std` come from the toolchain the build used, the image's or this machine's. `crossbind licenses` reads both and runs no cargo. Rust built before crossbind recorded this stops the list, saying what to do: build the project's own Rust again, and take a release of a Rust package it installed that this crossbind or a later one built. `--check` fails on a crate whose source holds no license text, or whose manifest names a license file outside its source.":
        '构建在其 cargo 运行的地方得知这些内容：cargo 会报告它为目标编译的每个单元，构建会把这些 crate 写在归档文件旁边（`rust-licenses.json`，Rust 包的预编译产物中也有），每个 crate 都附带 cargo 为它获取的源码中普通文件的文本，源码之外的文件则一概不包含。`rust-std` 的各行来自构建所用的工具链，即镜像中的或这台机器上的工具链。`crossbind licenses` 会读取这两者，不运行任何 cargo。在 crossbind 记录这些信息之前构建的 Rust 会让列表停止，并说明该怎么做：重新构建项目自己的 Rust 代码，并为它安装的 Rust 包换用由当前或更新版本的 crossbind 构建的版本。如果某个 crate 的源码中没有许可证文本，或者其清单指向源码之外的许可证文件，`--check` 会失败。',
};
