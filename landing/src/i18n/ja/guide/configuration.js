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
    'Identity and extensions': 'ID と拡張機能',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        '出力（`lib<name>.a`）とブラウザーのフォルダー `/opfs/<name>/` の名前になります。',
    'your package name': 'パッケージの名前',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        'ライブラリ、パッケージソース、言語、アプリの拡張機能。いずれもパッケージの `crossbind.extension.js` をオプション付きで呼び出したもので、`crossbind add` がインストールして登録します。ライブラリが使うライブラリも一緒に入り、マルチスレッドのライブラリがあるとビルドは `mt` になります（[スレッドとワーカー](/guide/threading/#mt)）。`cpp({ … })` は自分の C・C++ ヘッダーファイルを JavaScript に公開し（[下記](#cpp)）、`cargo({ … })` には `cargo:` がインポートするクレートを、`conan({ … })` には `conan:` がインポートするパッケージを書きます：[Rust](/guide/rust/) と [Conan](/guide/conan/) を参照してください。',
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        '別のフラグでソースから再ビルドするライブラリと、除外するライブラリや拡張機能。ビルド中のプロジェクトでのみ読み込まれます：[ソースからの再ビルド](/guide/libraries/#rebuild)を参照してください。',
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
    'Set it only when your layout differs.': 'レイアウトが異なる場合にだけ設定します。',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker からはプロジェクトフォルダーより上は見えません。モノレポでは、`base` をリポジトリのルートに向けます：',
    'C and C++ headers': 'C・C++ ヘッダーファイル',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        '自分のヘッダーファイルは `@crossbind/extension-cpp` の `cpp` を通じて JavaScript に公開されます。`crossbind add @crossbind/extension-cpp` がインストールして登録します。ヘッダーファイルを同梱するライブラリは cpp を一緒に持ち込むので、ライブラリのヘッダーファイルだけをインポートするプロジェクトはほかに何も登録しません。設定は呼び出しのオプションです：',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'ヘッダーファイルと SWIG モジュール（`.i`）のフォルダー。このファイルからの相対パスです。',
    'The endings of headers and of SWIG modules.': 'ヘッダーファイルと SWIG モジュールの拡張子。',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        'パッケージが Node.js アドオンにまるごと公開する、ライブラリのヘッダーファイル。パスかパッケージ名で指定します。',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'ライブラリのヘッダーファイルを SWIG が読むのに必要なもの。ライブラリが自身の `crossbind.extension.js` で cpp に渡し、そのライブラリのヘッダーファイルにだけ適用されます：[パッケージの公開](/guide/publishing/#family)を参照してください。',
    Target: 'ターゲット',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` はビルドするものを絞り込みます。ほとんどのプロジェクトが設定するのは `runtime` だけです：`'st'`（既定）か `'mt'`。`mt` はホストへの要求が増えます。[スレッドとワーカー](/guide/threading/)を参照してください。",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        '一部のターゲットだけの設定。エントリは、設定したすべてのフィールド（`platform`、`arch`、`runtime`、`buildType`、`runtimeEnv`）がターゲットと一致するときに適用されます。',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        '最もよくある用途であるデータファイルの同梱には、専用のページがあります：[データファイル](/guide/assets/)。',
    App: 'アプリ',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`extensions` の `app()` は、そのオプションでアプリ（`target: { runtimeEnv: 'app' }`）を記述します：名前、ID、アイコン、ウィンドウ、アプリを開くリンク、デバイスについて示す理由です。すべてのオプションは[アプリ](/guide/apps/#config)にあります。`extensions` にはアプリのほかの拡張機能も、`updater({ url, publicKey })` のようにそれぞれオプション付きで並べます。",
    Export: 'エクスポート',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` が意味を持つのはパッケージを公開する場合だけです：パッケージの利用者が受け取るものを記述します。',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "C と C++ には `'cmake'`。Rust のクレートは代わりに `extensions` に `rust({ crate: '.' })` を登録します（[パッケージの公開](/guide/publishing/#rust)）。",
    'The `.a` basenames the build makes, one per entry.': 'ビルドが作る `.a` のベース名。エントリごとに 1 つ。',
    'The include and library folder names inside `dist`.': '`dist` の中のインクルードフォルダーとライブラリフォルダーの名前。',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        '使われないコードを除かずに、すべてのアーカイブを丸ごとリンクします。メンバーが静的イニシャライザーから自身を登録する場合にだけ使います。',
    'TypeScript output': 'TypeScript の出力',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` は、ワーカーのランタイム向けに、生成されるすべての戻り値の型を `Promise<...>` で包みます。",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'パッケージの作成者向け：公開ヘッダー全体に対して `.d.ts` を 1 つ書き出し、`package.json` を設定するので、`<pkg>/<any>.h` のインポートに型が付きます。',
    'The rest': 'その他',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'C・C++ のソースとして扱うファイルの拡張子。ヘッダーファイルと SWIG モジュールの拡張子は cpp が決めます（[上記](#cpp)）。',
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
