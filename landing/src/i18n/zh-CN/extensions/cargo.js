// The cargo extension's page, its README (extensions/cargo/README.md), in Chinese (China), keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        '来自 crates.io 的 crate，项目的 Rust 代码使用它们，并以 `cargo:` 前缀导入，例如 `cargo:uuid`。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        '这会用项目的包管理器安装它，并把它列在 `crossbind.config.js` 中，它在那里接收项目使用的 crate：',
    Use: '用法',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "crate 的版本以文本形式给出，与 Cargo.toml 一样（`'0.10'`，绝不是 `0.1`），也可以写成 `{ version, features, defaultFeatures }`。库也可以声明 crate：构建只取每个 crate 一次，版本为项目声明的版本，否则为 caret 范围所满足的最高版本，并包含任一声明启用的每个 feature。[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) 介绍了导入 Rust 的三种方式和许可证条目。",
};
