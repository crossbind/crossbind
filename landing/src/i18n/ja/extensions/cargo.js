// The cargo extension's page, its README (extensions/cargo/README.md), in Japanese, keyed by its English.
export default {
    cargo: 'cargo',
    "Crates from crates.io, which a project's Rust uses and imports with the `cargo:` prefix, as `cargo:uuid`.":
        'crates.io のクレート。プロジェクトの Rust コードが使い、`cargo:uuid` のように `cargo:` プレフィックスでインポートします。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the crates the project uses:":
        'これはプロジェクトのパッケージマネージャーでインストールし、`crossbind.config.js` に登録します。そこでプロジェクトが使うクレートを受け取ります：',
    Use: '使い方',
    "A crate takes a version as text, as Cargo.toml does (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`. A library may declare crates too: the build takes each crate once, at the version the project declares, else the highest one caret meets, with every feature any of them turns on. [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) has the three ways to import Rust and the license rows.":
        "クレートには、Cargo.toml と同じくバージョンをテキストで（`'0.10'`、`0.1` ではなく）、または `{ version, features, defaultFeatures }` で指定します。ライブラリもクレートを宣言できます。ビルドは各クレートを 1 回だけ取り込みます。バージョンはプロジェクトが宣言したもの、なければキャレットが満たす最も高いもので、いずれかが有効にした feature はすべて含まれます。Rust をインポートする 3 つの方法とライセンス行は [rust.md](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#three-import-models) にあります。",
};
