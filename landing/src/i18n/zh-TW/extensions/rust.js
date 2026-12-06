// The rust extension's page, its README (extensions/rust/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'crossbind 綁定到 JavaScript 的 Rust：`.rs` 檔案、[`@crossbind/extension-cargo`](../cargo/README.md) 宣告的 crate、`cargo:` 匯入和 cargo 套件。',
    npm: 'npm',
    Source: '來源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它列為依賴套件：不需要安裝，也不需要列出。',
    Use: '用法',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) 說明了匯入 Rust 的三種方式、一般的 Rust 會對應成什麼，以及授權條款的資料列。',
    Platforms: '平台',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Web、Android 和 iOS 建置，以及適用 Linux、macOS 和 Windows 的 Node.js 附加元件；`platform: 'wasi'` 會略過 Rust。在工具鏈映像檔中進行的建置，會在旁邊執行 Rust 的工具映像檔；iOS 和 macOS 建置則和所有 `RUNNER=LOCAL` 下的建置一樣，使用你電腦上的 Rust。[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) 說明了這需要什麼。",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        '只有 crossbind 自己的擴充功能能提供語言，所以 `crossbind.config.js` 列出的任何擴充功能都無法取代它。',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        '`src/native` 下的 `.rs` 檔案會照原樣綁定到 JavaScript。crate 來自 `cargo({ … })`：',
};
