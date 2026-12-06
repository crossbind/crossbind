// The cargo extension's page, its README (extensions/cargo/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        '來自 crates.io 的 crate，專案的 Rust 程式碼會使用它們，並以 `cargo:` 前綴匯入，例如 `cargo:uuid`。',
    npm: 'npm',
    Source: '來源',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        '這會用專案的套件管理工具安裝它，並把它列在 `crossbind.config.js` 中，它在那裡接收專案使用的 crate：',
    Use: '用法',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "crate 的版本以文字指定，和 Cargo.toml 一樣（`'0.10'`，絕不是 `0.1`），也可以寫成 `{ version, features, defaultFeatures }`。函式庫也可以宣告 crate：建置只會取每個 crate 一次，版本為專案宣告的版本，否則為 caret 範圍所滿足的最高版本，並包含任一宣告啟用的每個 feature。[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) 說明了匯入 Rust 的三種方式和授權條目。",
};
