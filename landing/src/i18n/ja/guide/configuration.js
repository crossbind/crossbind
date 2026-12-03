// The guide's "Configuration" page (src/guide/pages/configuration.js) in Japanese, keyed by its English.
export default {
    Configuration: '設定',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'crossbind.config.js で宣言できるすべてのものと、そのパスの解決方法。',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        '`crossbind.config.js` はプロジェクトのルートに置き、ビルドを設定します。実行時のオプションは代わりに `initNative(opts)` に渡します。ほとんどのプロジェクトに必要なのは、以下の数行だけです。',
    'The minimum': '最小限の設定',
    'Always set paths.config': 'paths.config は常に設定する',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        '相対パスはこのファイルから解決されます。これがないと、別のフォルダーから開始したビルドは、間違った場所でソースを探します。',
    'Identity and dependencies': '名前と依存関係',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        '出力（`lib<name>.a`）とブラウザーのフォルダー `/opfs/<name>/` の名前になります。',
    'your package name': 'パッケージの名前',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        'ほかのパッケージの設定。それぞれ、`@crossbind/port-*-wasm/crossbind.config.js` のようなプラットフォームのバリアントから、ビルドするプラットフォームごとに 1 つずつインポートします。それらの依存関係も含まれ、マルチスレッドのものがあるとビルドは `mt` になります（[スレッドとワーカー](/guide/threading/#mt)）。',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        'プロジェクトが npm の外から取り込むもの：`packages.cargo` は `cargo:` でインポートするクレート（クレート名と Cargo の依存関係の指定）を、`packages.conan` は `conan:` でインポートするパッケージを持ちます。[Rust](/guide/rust/) と [Conan](/guide/conan/) を参照してください。',
    Paths: 'パス',
    'Always `import.meta.url`.': '常に `import.meta.url`。',
    'The project root.': 'プロジェクトのルート。',
    'the folder of `config`': '`config` のフォルダー',
    'A root above the project, for a monorepo (see below).': 'プロジェクトより上のルート。モノレポ向け（下記を参照）。',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'C++ のソースのルート（**配列**）。その順序がインクルードの優先順位を決めます。',
    'The build cache.': 'ビルドキャッシュ。',
    'The staging folder.': 'ステージングフォルダー。',
    'Where the built files go.': 'ビルドしたファイルの出力先。',
    'the same as `build`': '`build` と同じ',
    'Set them only when your layout differs.': 'レイアウトが異なる場合にだけ設定します。',
    'derived from `native`': '`native` から導出',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker からはプロジェクトフォルダーより上は見えません。モノレポでは、`base` をリポジトリのルートに向けます：',
    Target: 'ターゲット',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` はビルドするものを絞り込みます。ほとんどのプロジェクトが設定するのは `runtime` だけです：`'st'`（既定）か `'mt'`。`mt` はホストへの要求が増えます。[スレッドとワーカー](/guide/threading/)を参照してください。",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        '一部のターゲットだけの設定。エントリは、設定したすべてのフィールド（`platform`、`arch`、`runtime`、`buildType`、`runtimeEnv`）がターゲットと一致するときに適用されます。',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        '最もよくある用途であるデータファイルの同梱には、専用のページがあります：[データファイル](/guide/assets/)。',
    App: 'アプリ',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "`app` はアプリ（`target: { runtimeEnv: 'app' }`）を記述します：名前、ID、アイコン、ウィンドウ、アプリを開くリンク、デバイスを使う理由、アップデート。すべてのキーは[アプリ](/guide/apps/#config)にあります。`extensions` には、アプリの拡張機能を、それぞれのパッケージの `crossbind.extension.js` から登録します。",
    Export: 'エクスポート',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` が意味を持つのはパッケージを公開する場合だけです：パッケージの利用者が受け取るものを記述します。',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "C と C++ には `'cmake'`、プラットフォームごとにビルドする Rust クレートには `'cargo'`。",
    '`cargo` only: the folder that holds `Cargo.toml`.': '`cargo` のみ：`Cargo.toml` のあるフォルダー。',
    'The `.a` basenames the build makes, one per entry.': 'ビルドが作る `.a` のベース名。エントリごとに 1 つ。',
    'The include and library folder names inside `dist`.': '`dist` の中のインクルードフォルダーとライブラリフォルダーの名前。',
    'Extra `Vec<T>` classes to expose without touching the Rust source.': 'Rust のソースに手を加えずに公開する、追加の `Vec<T>` クラス。',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        '使われないコードを除かずに、すべてのアーカイブを丸ごとリンクします。メンバーが静的イニシャライザーから自身を登録する場合にだけ使います。',
    'TypeScript output': 'TypeScript の出力',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` は、ワーカーのランタイム向けに、生成されるすべての戻り値の型を `Promise<...>` で包みます。",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'パッケージの作成者向け：公開ヘッダー全体に対して `.d.ts` を 1 つ書き出し、`package.json` を設定するので、`<pkg>/<any>.h` のインポートに型が付きます。',
    'The rest': 'その他',
    'Which file extensions count as headers, sources and SWIG modules.': 'ヘッダーファイル、ソース、SWIG モジュールとして扱うファイルの拡張子。',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'ここでは設定しないでください：ビルドのフックは `crossbind.build.js` に置き、それがマージされます。',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'ターゲットが有効かどうかの確認を上書きします。既定では、出力が存在するかどうかを確認します。',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'マシンの設定（ランナー、Xcode のチーム、ローカルの wasi-sdk）は、プロジェクトの設定ではなく `~/.crossbind/config.json` に置きます。複数の層で設定を変えられる場合は、最も高い層を使います：[上書きの階層](/guide/architecture/#overrides)を参照してください。',
    'Not in this file: runtime options': 'このファイルに書かないもの：実行時のオプション',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`crossbind.config.js` の `useWorker: true` は何もしません。実行時のオプションは `initNative` に渡します：',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'すべてのオプションは [Runtime API](/guide/runtime-api/#options) にあります。動作を最も大きく変えるもの：[スレッドとワーカー](/guide/threading/)と[ファイル](/guide/filesystem/)。',
};
