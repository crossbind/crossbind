// The guide's "crates.io" page (src/guide/pages/crates-io.js) in Japanese, keyed by its English.
export default {
    'crates.io': 'crates.io',
    'Import a Rust crate from crates.io into JavaScript with the cargo: scheme, without writing Rust.':
        'Rust を書かずに、cargo: スキームで crates.io の Rust クレートを JavaScript にインポートします。',
    "Declare a crate in `cargo({ … })` in `crossbind.config.js` and import it with the `cargo:` prefix. crossbind reads the crate's sources and generates the bridge: you write no Rust and no glue.":
        'クレートを `crossbind.config.js` の `cargo({ … })` に宣言し、`cargo:` プレフィックスでインポートします。crossbind はクレートのソースを読んでブリッジを生成するので、Rust もグルーコードも書く必要はありません。',
    'What you need': '必要なもの',
    'The same as for [Rust](/guide/rust/#setup): with the default Docker runner, you need Rust on your machine only for iOS and macOS builds. The first build of a crate needs the network to reach crates.io.':
        '[Rust](/guide/rust/#setup) と同じです。既定の Docker ランナーでは、マシン上に Rust が必要なのは iOS と macOS のビルドだけです。クレートの最初のビルドでは、crates.io に接続するためにネットワークが必要です。',
    'Declare the crate': 'クレートを宣言する',
    '`crossbind add @crossbind/extension-cargo` installs cargo, which brings Rust, and lists it. Declare crates in its call: the key is the crate name; the value is a version requirement, as a `Cargo.toml` writes one, or `{ version, features, defaultFeatures }`.':
        '`crossbind add @crossbind/extension-cargo` は、Rust を連れてくる cargo をインストールして登録します。クレートはその呼び出しに宣言します。キーはクレート名、値は `Cargo.toml` と同じ書き方のバージョン要件、または `{ version, features, defaultFeatures }` です。',
    'Import it': 'インポートする',
    'The prefix keeps a crate apart from an npm package of the same name, as `node:` does. One `initNative()` binds every module. Importing a crate that `cargo({ … })` does not declare fails the build.':
        'このプレフィックスは、`node:` と同じように、クレートを同じ名前の npm パッケージと区別します。1 回の `initNative()` ですべてのモジュールがバインドされます。`cargo({ … })` が宣言していないクレートをインポートすると、ビルドは失敗します。',
    'In a browser the module runs in a worker by default, so each call returns a promise ([Browser](/guide/browser/#runtime)). Node.js without a bundler resolves `cargo:` imports through the hooks `crossbind build -e node` writes ([Node.js](/guide/node/)).':
        'ブラウザーではモジュールが既定でワーカーの中で動くので、各呼び出しは Promise を返します（[ブラウザー](/guide/browser/#runtime)）。バンドラーなしの Node.js は、`crossbind build -e node` が書き出すフックを通して `cargo:` のインポートを解決します（[Node.js](/guide/node/)）。',
    'Two crates may export the same name, as `semver::Version` and `uuid::Version` do. Import each from its `cargo:` module and rename with `as`; on the module object `initNative()` resolves to, they have prefixed names.':
        '`semver::Version` と `uuid::Version` のように、2 つのクレートが同じ名前をエクスポートすることがあります。それぞれを自分の `cargo:` モジュールからインポートし、`as` で名前を変えてください。`initNative()` が解決するモジュールオブジェクトでは、それらはプレフィックス付きの名前になります。',
    'One module at a time': 'モジュールを 1 つずつ',
    'A crate that keeps its API in modules is imported one public module at a time, with `/` between the crate and each module level. xxhash-rust exports nothing from its root:':
        'API をモジュールに置くクレートは、公開モジュールを 1 つずつインポートします。クレートと各モジュール階層の間は `/` で区切ります。xxhash-rust はルートから何もエクスポートしていません：',
    'The module must be public all the way from the crate root and enabled by the features you declare; an inline `mod x { ... }` block cannot be imported. All imports of one crate share one bridge, so a type is the same JavaScript class whichever module you reach it through.':
        'モジュールは、クレートのルートからずっと公開されていて、宣言した feature で有効になっている必要があります。インラインの `mod x { ... }` ブロックはインポートできません。1 つのクレートのインポートはすべて 1 つのブリッジを共有するので、型はどのモジュールを通して到達しても同じ JavaScript のクラスです。',
    'Through your own .rs file': '独自の .rs ファイルを通して',
    'A declared crate is also a dependency of your `.rs` files in `src/native`. Write a small Rust surface over it to reach an API that does not bind as it is, such as a generic one. See [Rust](/guide/rust/#local-rs).':
        '宣言したクレートは、`src/native` の `.rs` ファイルの依存関係にもなります。ジェネリックな API のように、そのままではバインドされない API に到達するには、その上に小さな Rust の層を書いてください。[Rust](/guide/rust/#local-rs) を参照してください。',
    'What binds': 'バインドされるもの',
    "crossbind reads the crate's own sources, following its `mod` trees, `pub use` re-exports and modules declared inside macros, with the features you enabled. An item behind a disabled feature does not bind, and one that only some targets compile (`target_arch`, `target_os`) is left out everywhere, so one bridge builds on every platform.":
        'crossbind は、有効にした feature で、`mod` のツリー、`pub use` の再エクスポート、マクロ内で宣言されたモジュールをたどってクレート自身のソースを読みます。無効な feature の背後にあるアイテムはバインドされず、一部のターゲットでしかコンパイルされないアイテム（`target_arch`、`target_os`）はどこでも除外されるので、1 つのブリッジがすべてのプラットフォームでビルドできます。',
    'Types map as on the [Rust](/guide/rust/#mapping) page. A crate whose API is generic, or that only re-exports other crates, may have nothing to bind; the build then warns.':
        '型は [Rust](/guide/rust/#mapping) のページと同じように対応します。API がジェネリックなクレートや、ほかのクレートを再エクスポートするだけのクレートには、バインドするものがないことがあり、その場合はビルドが警告を出します。',
    'Where it builds': 'ビルド先',
    'Crates download into `~/.crossbind/cache/cargo`, which every project shares, and build for:':
        'クレートは、すべてのプロジェクトが共有する `~/.crossbind/cache/cargo` にダウンロードされ、次のターゲット向けにビルドされます：',
    'WebAssembly, wasm32, `st` and `mt`.': 'WebAssembly：wasm32、`st` と `mt`。',
    'React Native on Android and iOS.': 'Android と iOS の React Native。',
    'Node.js addons for macOS, Linux (glibc and musl) and Windows.':
        'macOS、Linux（glibc と musl）、Windows 向けの Node.js アドオン。',
    'Versions and the lockfile': 'バージョンとロックファイル',
    "The value becomes the crate's line in a generated `Cargo.toml`, so Cargo's rules apply: `'1'` accepts any 1.x release, and `features` and `default-features` work in the inline table.":
        "値は生成される `Cargo.toml` のクレートの行になるので、Cargo のルールが適用されます。`'1'` は任意の 1.x のリリースを受け入れ、インラインテーブルでは `features` と `default-features` が使えます。",
    'The first build writes `crossbind.cargo.lock` next to `crossbind.config.js`. It pins every crate the build links, dependencies included: commit it. Later builds follow it; delete it to resolve every version again.':
        '最初のビルドで、`crossbind.config.js` の隣に `crossbind.cargo.lock` が書き出されます。依存関係を含め、ビルドがリンクするすべてのクレートを固定するので、コミットしてください。以降のビルドはそれに従います。削除すると、すべてのバージョンが改めて解決されます。',
    TypeScript: 'TypeScript',
    "Each `cargo:` import is typed by an ambient module, `declare module 'cargo:uuid'`, under `.crossbind/rust-crates/types/`, which `@crossbind/typescript-config` includes. A tsconfig that defines its own `include` replaces that list rather than adding to it, so keep the folder in yours:":
        "各 `cargo:` インポートは、`.crossbind/rust-crates/types/` にあるアンビエントモジュール `declare module 'cargo:uuid'` で型付けされ、`@crossbind/typescript-config` がそれを含めます。独自の `include` を定義する tsconfig は、そのリストに追加するのではなく置き換えるので、お使いの tsconfig にもこのフォルダーを入れてください：",
    "For worker mode, set `dts: 'promise'`; see [Runtime API](/reference/js/init-native/#types).":
        "ワーカーモードでは `dts: 'promise'` を設定します。[Runtime API](/reference/js/init-native/#types) を参照してください。",
    Limits: '制限',
    'No WASI builds: there is no `wasm32-wasip3` Rust target yet.':
        'WASI のビルドはありません。`wasm32-wasip3` の Rust ターゲットがまだないからです。',
    'In React Native, Metro learns `cargo:<crate>/<module>` imports by scanning your sources when it starts, so a specifier assembled at run time, or written in a package outside the app, fails at first and is found from the next Metro start.':
        'React Native では、Metro が起動時にソースをスキャンして `cargo:<crate>/<module>` のインポートを把握するので、実行時に組み立てたモジュール指定子や、アプリの外のパッケージに書かれたモジュール指定子は、最初は失敗し、次に Metro を起動したときから見つかるようになります。',
};
