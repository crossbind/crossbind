// The rust extension's page, its README (extensions/rust/README.md), in Japanese, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates [`@crossbind/extension-cargo`](../cargo/README.md) declares, `cargo:` imports and cargo packages.':
        'crossbind が JavaScript にバインドする Rust：`.rs` ファイル、[`@crossbind/extension-cargo`](../cargo/README.md) が宣言するクレート、`cargo:` インポート、cargo パッケージ。',
    npm: 'npm',
    Source: 'ソース',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind の依存関係に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    '[rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust, what plain Rust maps to and the license rows.':
        'Rust をインポートする 3 つの方法、通常の Rust が何に対応するか、ライセンスの行は [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) にあります。',
    Platforms: 'プラットフォーム',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platform: 'wasi'` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=LOCAL`, use the Rust on your machine. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) says what that takes.":
        "Web、Android、iOS のビルドと、Linux、macOS、Windows 向けの Node.js アドオン。`platform: 'wasi'` では Rust を飛ばします。ツールチェーンイメージでのビルドは、その横で Rust のツールイメージを実行します。iOS と macOS のビルドは、`RUNNER=LOCAL` でのすべてのビルドと同じく、手元のマシンの Rust を使います。必要なものは [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#requirement) にあります。",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        '言語を提供できるのは crossbind 自身の拡張機能だけなので、`crossbind.config.js` に記載した拡張機能がこれを置き換えることはありません。',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        '`src/native` にある `.rs` ファイルは、そのまま JavaScript にバインドされます。クレートは `cargo({ … })` から取り込みます：',
};
