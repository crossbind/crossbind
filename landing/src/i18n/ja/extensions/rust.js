// The rust extension's page, its README (extensions/rust/README.md), in Japanese, keyed by its English.
export default {
    rust: 'rust',
    'Rust, as crossbind binds it: `.rs` files, the crates `@crossbind/extension-cargo` declares, `cargo:` imports and cargo packages.':
        'crossbind が JavaScript にバインドする Rust：`.rs` ファイル、`@crossbind/extension-cargo` が宣言するクレート、`cargo:` インポート、cargo パッケージ。',
    npm: 'npm',
    Source: 'ソース',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind の依存関係に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    '[The guide](/guide/rust/) has the three ways to import Rust, and the reference [what plain Rust maps to](/reference/bindings/rust/) and [the license rows](/reference/extension-options/rust/#licenses).':
        'Rust をインポートする 3 つの方法は[ガイド](/guide/rust/)に、[通常の Rust が何に対応するか](/reference/bindings/rust/)と[ライセンスの行](/reference/extension-options/rust/#licenses)はリファレンスにあります。',
    Platforms: 'プラットフォーム',
    "Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows; `platforms: ['wasi']` skips Rust. A build in a toolchain image runs Rust's tool image beside it, and iOS and macOS builds, as every build under `RUNNER=local`, use the Rust on your machine. [The guide](/guide/rust/#setup) says what that takes.":
        "Web、Android、iOS のビルドと、Linux、macOS、Windows 向けの Node.js アドオン。`platforms: ['wasi']` では Rust を飛ばします。ツールチェーンイメージでのビルドは、その横で Rust のツールイメージを実行します。iOS と macOS のビルドは、`RUNNER=local` でのすべてのビルドと同じく、手元のマシンの Rust を使います。必要なものは[ガイド](/guide/rust/#setup)にあります。",
    "Only crossbind's own extensions give a language, so no extension `crossbind.config.js` lists takes this one's place.":
        '言語を提供できるのは crossbind 自身の拡張機能だけなので、`crossbind.config.js` に記載した拡張機能がこれを置き換えることはありません。',
    'A `.rs` file under `src/native` binds as it is. Crates come from `cargo({ … })`:':
        '`src/native` にある `.rs` ファイルは、そのまま JavaScript にバインドされます。クレートは `cargo({ … })` から取り込みます：',
};
