// The rust extension's page, its README (extensions/rust/README.md), in Chinese (China), keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'crossbind 绑定到 JavaScript 的 Rust：`.rs` 文件、[`@crossbind/extension-cargo`](../cargo/README.md) 声明的 crate、`cargo:` 导入和 cargo 包。',
    npm: 'npm',
    Source: '来源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它作为依赖：无需安装，也无需列出。',
    Use: '用法',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) 介绍了导入 Rust 的三种方式、纯 Rust 对应到什么，以及许可证条目。',
    Platforms: '平台',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Web、Android 和 iOS 构建，以及 Linux、macOS 和 Windows 的 Node.js 插件；`platform: 'wasi'` 会跳过 Rust。在工具链镜像中进行的构建，会在旁边运行 Rust 的工具镜像；iOS 和 macOS 构建，以及 `RUNNER=LOCAL` 下的所有构建，则使用你机器上的 Rust。[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) 说明了这需要什么。",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        '只有 crossbind 自己的扩展才能提供语言，因此 `crossbind.config.js` 中列出的任何扩展都不会取代这个扩展。',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        '`src/native` 下的 `.rs` 文件会按原样绑定到 JavaScript。crate 来自 `cargo({ … })`：',
};
