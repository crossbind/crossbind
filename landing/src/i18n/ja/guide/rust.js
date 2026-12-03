// The guide's "Rust" page (src/guide/pages/rust.js) in Japanese, keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        'C++ の隣に Rust を書き、ヘッダーファイルと同じように .rs ファイルを JavaScript からインポートします。',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Rust は C++ のヘッダーファイルと同じようにバインドされます。`struct`、`impl` ブロック、`pub fn` はクラスと関数になり、書くべきマクロやグルーコードはありません。ほかのネイティブのソースの隣にファイルを書いてインポートしてください。',
    Setup: 'セットアップ',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        '既定の Docker ランナーでは、Web、Android、Linux、Windows 向けのビルドにマシン上の Rust は不要です。cargo はツールチェーンイメージの中で動きます。iOS と macOS のビルドは、`RUNNER=LOCAL` でのすべてのビルドと同じように Mac 上で cargo を実行するので、`cargo` とプラットフォームのターゲットが必要です。変更されていないコードは再ビルドされません。',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        'バインディング層は 1 つの開発依存関係です。Vite、Rollup、Webpack、React Native のプラグインがすでにそれを含むので、ほとんどのプロジェクトには入っています：',
    'Two limits': '2 つの制限',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` は Rust を扱いません。`wasm32-wasip3` の Rust ターゲットがまだないからです。また `RUNNER=LOCAL` では、wasm の `mt` ランタイムに atomics 付きでビルドされた std が必要です。固定された `rustc` なら crossbind がそれをダウンロードし、それ以外では nightly で std を再ビルドします。そのためには一度 `rustup toolchain install nightly --component rust-src` を実行する必要があります。",
    'Import a .rs file': '.rs ファイルをインポートする',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        '`src/native` で C++ の隣に Rust を書き、ヘッダーファイルと同じようにファイルをインポートします：',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        'ブリッジはそのファイルの公開アイテムを読みます。ファイルが使うクレートは `crossbind.config.js` の `packages.cargo` に入れます。クレートを直接インポートできるようにするのと同じマップです（[crates.io](/guide/crates-io/)）：',
    'What plain Rust maps to': '通常の Rust の対応先',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + `impl` のメソッド',
    'class with methods (`Type::new` becomes the constructor)': 'メソッドを持つクラス（`Type::new` がコンストラクターになる）',
    '`&str` / `&String` parameters, `String` returns': '`&str` / `&String` の引数、`String` の戻り値',
    strings: '文字列',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': '数値 / 真偽値',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`（双方向）',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': '`Result<T, E>` の戻り値',
    'throws an `Error` on `Err`': '`Err` のときに `Error` を投げる',
    'free `pub fn`': '非メンバーの `pub fn`',
    'plain exported function': '通常のエクスポートされた関数',
    '`&OtherClass` parameters': '`&OtherClass` の引数',
    "pass the other class's instance": 'ほかのクラスのインスタンスを渡す',
    'real JS values, deep-copied at the boundary': '実際の JS の値（境界でディープコピー）',
    'shared ownership across several JS handles': '複数の JS ハンドルにまたがる共有所有権',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': '同一性を保つ JS の値と、JS へのコールバック',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        'スライス、コレクション、serde の型、`std::io` のストリームは[完全な表](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to)にあります。6 個を超える引数を持つ関数（`new` は 7 個）のように、ブリッジが扱えない関数は除外されます。',
    'JsValue and JsFunction need a synchronous runtime': 'JsValue と JsFunction には同期的なランタイムが必要',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        'React Native、Node.js のアドオン、ページスレッドの wasm `st`（ブラウザーでは `useWorker: false`）で動きます。ブラウザーの既定であるワーカーの背後では、`serde_json::Value` を使ってください。関数は渡せず、同一性も失われます。',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'panic は、panic のメッセージを持つ `Error` として JavaScript に届きます。クラッシュとして扱ってください。wasm ではその後インスタンスが使えなくなるので、新しいモジュールを開始します。Rust をリンクする wasm のビルドには、Emscripten の 64 KiB ではなく 1 MiB のスタックが与えられます。さらに必要なら、`targetSpecs` の `binary.emccFlags` で `-sSTACK_SIZE` を設定してください。',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        'Rust をほかのプロジェクトにインストールしてもらうためにリリースするには、クレートをパッケージとして公開します。[パッケージの公開](/guide/publishing/#rust)を参照してください。',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        '`.rs` のインポートは、ヘッダーファイルと同じように `@crossbind/typescript-config` を通して型付けされます。[Runtime API](/guide/runtime-api/#types) のとおりに設定してください。',
};
