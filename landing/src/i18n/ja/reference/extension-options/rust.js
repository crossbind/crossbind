// The reference's "rust() and cargo()" page (src/reference/pages/extension-options/rust.js) in Japanese, keyed by its English.
export default {
    'rust() and cargo()': 'rust() と cargo()',
    'The options of rust() and cargo(), crossbind.cargo.lock and the licenses of Rust builds.':
        'rust() と cargo() のオプション、crossbind.cargo.lock、Rust のビルドのライセンス。',
    '`rust()` builds `.rs` files and Rust crates; `cargo()` gives a project the crates of crates.io. This page lists their options, the lock file and what a build reports of licenses.':
        '`rust()` は `.rs` ファイルと Rust のクレートをビルドし、`cargo()` は crates.io のクレートをプロジェクトに提供します。このページでは、それらのオプション、ロックファイル、そしてビルドがライセンスについて報告するものを挙げます。',
    Options: 'オプション',
    'Builds the `.rs` files under the native paths, each bound as it is. `cargo()` brings it.':
        'ネイティブのパスの下にある `.rs` ファイルを、それぞれそのままバインドしてビルドします。`cargo()` はこれを持ち込みます。',
    "In a package's own `extensions`: makes the package a Rust crate's, `crate` being the folder of its `Cargo.toml`, as `'.'`. crossbind runs `cargo build --release --target <triple>` for each platform and stages the `.a` as any prebuilt's, and apps import the package by name, as a C++ package.":
        "パッケージ自身の `extensions` の中で：パッケージを Rust のクレートのものにします。`crate` はその `Cargo.toml` のフォルダーで、`'.'` のように指定します。crossbind は各プラットフォームで `cargo build --release --target <triple>` を実行し、ほかのビルド済みのものと同じように `.a` を配置します。アプリは、C++ のパッケージと同じく、名前でパッケージをインポートします。",
    "The crates `cargo:` imports, by name: a requirement as `Cargo.toml` writes one, as text, `'1'` or `'>=1.2, <2'` (`'0.10'`, never `0.1`), or `{ version, features, defaultFeatures }`.":
        "`cargo:` がインポートするクレートを名前で指定します：`Cargo.toml` と同じ書き方の要件をテキストで（`'1'` や `'>=1.2, <2'`。`'0.10'` であり、`0.1` ではありません）、または `{ version, features, defaultFeatures }`。",
    "A library or an extension may declare crates of its own the same way: each crate builds once, with the project's requirement where it declares the crate, else the highest one caret meets, and every feature any declarer turns on. An undeclared `cargo:` import fails the build.":
        'ライブラリや拡張機能も、同じ方法で自身のクレートを宣言できます：各クレートは 1 回だけビルドされ、プロジェクトがそのクレートを宣言していればその要件で、なければキャレットが満たす最も高いバージョンで、いずれかの宣言側が有効にしたすべての feature とともにビルドされます。宣言されていない `cargo:` インポートはビルドを失敗させます。',
    'crossbind.cargo.lock': 'crossbind.cargo.lock',
    "The first build that links the app's Rust writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it and add crates it does not list yet; delete it to resolve every version again. It is not named `Cargo.lock`, which a package with a crate at its root already has.":
        'アプリの Rust をリンクする最初のビルドで、`crossbind.config.js` の隣に `crossbind.cargo.lock` が書き出されます。依存関係を含め、ビルドがリンクするすべてのクレートを固定するので、コミットしてください。以降のビルドはそれに従い、まだ挙げられていないクレートを追加します。削除すると、すべてのバージョンが改めて解決されます。名前が `Cargo.lock` でないのは、ルートにクレートを持つパッケージがすでにそれを持っているからです。',
    Licenses: 'ライセンス',
    "`crossbind licenses --platform <platform>` lists what the build's Rust links on that platform, in its rows, `--notices`, `--sbom`, `--check` and the page's `crossbind/licenses` alike:":
        '`crossbind licenses --platform <platform>` は、そのプラットフォームでビルドの Rust がリンクするものを、行、`--notices`、`--sbom`、`--check`、ページの `crossbind/licenses` のいずれでも同じように挙げます：',
    'each crate the module links for its target, with its version, the license its manifest declares (an expression stays one: `MIT OR Apache-2.0`) and the texts of its own license files. A build dependency, a procedural macro and a development dependency only build it, and are not listed;':
        'モジュールがそのターゲット向けにリンクする各クレート。バージョン、マニフェストが宣言するライセンス（式は式のまま：`MIT OR Apache-2.0`）、そしてクレート自身のライセンスファイルの本文を伴います。ビルド依存関係、手続き型マクロ、開発依存関係はビルドに使われるだけで、挙げられません。',
    "`rust-std`, Rust's standard library, with the notice its toolchain keeps of it and of each crate it carries (`COPYRIGHT-library.html`, kept as text) and the texts of the licenses that notice names.":
        'Rust の標準ライブラリである `rust-std`。ツールチェーンが標準ライブラリと、それが含む各クレートについて保持するライセンス表示（`COPYRIGHT-library.html`。テキストとして保持）と、その表示が挙げるライセンスの本文を伴います。',
    "The build knows them where its cargo runs: cargo reports each unit it compiled for the target, and the build writes those crates beside the archive (`rust-licenses.json`, in a Rust package's prebuilt too), each with the texts of regular files inside the source cargo fetched for it, and of none outside it. The rows of `rust-std` come from the toolchain the build used, the image's or this machine's. `crossbind licenses` reads both and runs no cargo. Rust built before crossbind recorded this stops the list, saying what to do: build the project's own Rust again, and take a release of a Rust package it installed that this crossbind or a later one built. `--check` fails on a crate whose source holds no license text, or whose manifest names a license file outside its source.":
        'ビルドは、cargo が実行される場所でそれらを把握します：cargo はターゲット向けにコンパイルした各ユニットを報告し、ビルドはそれらのクレートをアーカイブの隣（`rust-licenses.json`。Rust のパッケージのビルド済みのものにも含まれます）に書き出します。各クレートには、cargo がそのクレートのために取得したソース内の通常のファイルの本文が伴い、ソースの外のものは伴いません。`rust-std` の行は、ビルドが使ったツールチェーン（イメージのもの、またはこのマシンのもの）から来ます。`crossbind licenses` は両方を読み、cargo を実行しません。crossbind がこれを記録するようになる前にビルドされた Rust は、対処法を示して一覧を停止させます：プロジェクト自身の Rust をビルドし直し、インストールした Rust のパッケージについては、この crossbind 以降がビルドしたリリースを使ってください。`--check` は、ソースにライセンスの本文がないクレートや、マニフェストがソースの外のライセンスファイルを指定するクレートで失敗します。',
};
