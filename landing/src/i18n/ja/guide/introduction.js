// The guide's "Introduction" page (src/guide/pages/introduction.js) in Japanese, keyed by its English.
export default {
    Introduction: '概要',
    'What crossbind does, what one import buys you, and where the output runs.':
        'crossbind の役割、1 つのインポートで得られるもの、出力が動く場所を説明します。',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind は C++ と Rust を、WebAssembly、Node-API アドオン、iOS と Android のネイティブライブラリにコンパイルし、通常のモジュールとして JavaScript に渡します。ヘッダーファイルをインポートすると、そこからバインディングが生成されます。同じソースから、手元のページを包むアプリや、JavaScript を必要としない実行可能ファイルもビルドできます。',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'グルーコードも、2 つ目のビルドシステムも要りません。ヘッダーが宣言するもの（関数、クラス、継承、オーバーロード、vector、map、列挙型）は、すべて同じ名前で JavaScript に現れます。',
    'One import, no glue': 'インポート 1 つで、グルーコードなし',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'C++ を `src/native` に置き、JavaScript からヘッダーファイルをインポートします。`initNative()` を 1 回呼び出し、それが解決された後は、ヘッダーファイルが宣言するものをすべて呼び出せます。ブラウザーではモジュールが既定で Web Worker の中で動くので、呼び出しは Promise を返します。',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust も同じように使えます。アプリの `.rs` ファイルか、`cargo:` で crates.io のクレートをインポートします。[Rust](/guide/rust/) を参照してください。',
    'Libraries you do not have to build': 'ビルドしなくてよいライブラリ',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 個の C と C++ のライブラリが、`@crossbind/extension-<name>` としてビルド済みでリリースされています。GDAL、OpenSSL、SQLite、GEOS、PROJ などを、アップストリームのソースから固定したバージョンでビルドしたものです。お使いのプラットフォーム向けのバリアントをインストールしてヘッダーファイルをインポートすれば、コンパイルされるのは独自のコード、バインディング、最後のリンクだけです。',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        '1 回の `initNative()` で、インポートするすべてのヘッダーファイルを扱えます。詳しくは[ビルド済みライブラリ](/guide/prebuilt-libraries/)を参照してください。すべてのライブラリは[ライブラリ](/extensions/#libraries)に一覧があります。',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        '同じインポートで 2 つのレジストリに届きます。`cargo:` で [crates.io](/guide/crates-io/) の Rust クレートを、`conan:` で [ConanCenter](/guide/conan/) の C や C++ のパッケージを使えます。',
    'Where the output runs': '出力が動く場所',
    'What is produced': '生成されるもの',
    '[Browser](/guide/browser/)': '[ブラウザー](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler': 'WebAssembly と JavaScript ローダー（バンドラー経由）',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly、またはネイティブの Node-API アドオン',
    '[Edge](/guide/edge/)': '[エッジ](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'Cloudflare Workers 向けの WebAssembly、または `wasi:http` コンポーネント',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'Node-API アドオン（メインプロセスで読み込み）',
    '[Apps](/guide/apps/)': '[アプリ](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page': '手元のページを包む macOS、Linux、Windows、iOS、Android のアプリ',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'JSI 経由の iOS と Android のネイティブコード（wasm なし）',
    '[Executables](/guide/executables/)': '[実行可能ファイル](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command': 'macOS、Linux、Windows のネイティブプログラム、または WASI コマンド',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'これらのプラットフォームの間で JavaScript は同じままで、変わるのはビルドのターゲットだけです。実行可能ファイルと `wasi:http` コンポーネントは、JavaScript のホストなしで動きます。',
    'What ends up in your bundle': 'バンドルに入るもの',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'リンクされるのは、インポートしたヘッダーファイルから到達できるコードだけです。大きなライブラリの 2 つの関数を使うなら、コストはその関数の分だけで、ライブラリ全体ではありません。例外は Android で、そのビルドはアーカイブ全体をリンクします。',
    'What you can tune: [Performance and size](/guide/performance/).': '調整できること：[パフォーマンスとサイズ](/guide/performance/)。',
    'Two ways to use it': '2 つの使い方',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**C++ や Rust を自分で書く。** 独自のソースを `src/native` に置き、ヘッダーファイルでインポートします。処理をネイティブ側に置くべきとき、たとえばパイプライン全体を 1 回の呼び出しで実行したいときに最適です。',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**ビルド済みのライブラリを JavaScript から呼び出す。** パッケージのヘッダーファイルをインポートして呼び出します。最も手早く始められます。',
    'Both use the same `initNative()` and mix freely in one project.':
        'どちらも同じ `initNative()` を使い、1 つのプロジェクトで自由に組み合わせられます。',
    'Build time and run time': 'ビルド時と実行時',
    'Two files and one call set crossbind up, each read at its own time:':
        'crossbind は 2 つのファイルと 1 つの呼び出しで設定し、それぞれ別のタイミングで読み込まれます：',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`：ビルド時に `crossbind build` とバンドラーのプラグインが読み込みます。何を、どのプラットフォーム向けに、どの拡張機能でビルドするか。すべてのプロジェクトにあります：[crossbind.config.js](/reference/config/crossbind-config/)。',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`：アプリの実行時に呼び出します。モジュールが起動するときのワーカー、ファイル、環境。すべてのアプリが呼び出します：[initNative()](/reference/js/init-native/)。',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`。ビルド時に読み込まれ、C または C++ のライブラリをラップするパッケージにだけあります：[ライブラリのレシピ](/reference/extension-api/libraries/)。',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "オプションは、それが読み込まれる場所に書きます：`useWorker: true` は `initNative()` のオプションなので、`crossbind.config.js` に書いても何も起きません。また、`useWorker` と `threading: 'mt'` は別々の選択です：スレッドなしのワーカーも、ワーカーなしのスレッドも可能です。",
    'Why crossbind': 'crossbind を選ぶ理由',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'ヘッダーファイルのインポートの下で、crossbind は JavaScript の実行環境向けにネイティブライブラリを配布します：バージョン付きのパッケージ、ターゲットごとのバイナリ、その依存関係、ビルドのレシピ、ランタイムアダプター。',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**ターゲットに応じた配布。** 1 つのパッケージファミリが WebAssembly、iOS、Android、デスクトップ、WASI のバリアントを持ち、各ビルドは自分のターゲット向けのものだけを使います。',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**ネイティブの依存関係の解決。** パッケージがネイティブの依存関係を宣言するので、正しい順序でビルドしてリンクされます。',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**再現可能なパッケージ契約。** ライブラリのレシピは、アップストリームのバージョン、ソースのハッシュ、ライセンスを固定します。',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**手書きのバインディンググルーは不要。** 関数、クラス、列挙型、コンテナー、標準ライブラリの型は、手元にあるヘッダーファイルからバインドされます。',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ と Rust。** 独自のソース、`cargo:` のクレート、ネイティブパッケージを同じ方法でインポートします。',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**公式のインテグレーションとライブラリ。** バンドラープラグインは変更された部分だけを再ビルドし、ビルド済みのライブラリが GDAL、SQLite、OpenSSL、GEOS、PROJ などを提供します。',
    'When you may not need it': 'crossbind が必要ない場合',
    'A narrower problem may have a simpler answer:': '問題の範囲が狭ければ、もっと簡単な解決策があるかもしれません：',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        'Node-API のパッケージで必要なことがすでにできている Node.js のプロジェクトは、それを使い続けられます：crossbind のライブラリがあるだけでは、置き換える理由になりません。',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'Electron のアプリは Electron のままで、メインプロセスの Node-API アドオンとして crossbind 経由で C++ を取り込めます（[Electron](/guide/electron/)）。crossbind のアプリは、Node.js を含まないシステムの WebView でページを実行します。',
    'A small C module for the browser alone may need only Emscripten.':
        'ブラウザーだけで使う小さな C のモジュールなら、Emscripten だけで足りるかもしれません。',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        '大きなネイティブライブラリをすべてのクライアントに配布するより、アプリから呼び出すサービスのほうが簡単な場合もあります。',
    'Limits worth knowing': '知っておくべき制限',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'ブラウザーの OPFS には `useWorker: true` が必要です。ブラウザーが同期的なファイルアクセスを許すのはワーカーの中だけだからです。',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "ブラウザーのマルチスレッドビルド（`runtime: 'mt'`）には、本番環境で COOP/COEP ヘッダーが必要です。スレッドプールのワーカーは既定で 2 つで、その数は設定できます。",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Cloudflare Workers のようなエッジの実行環境は、メモリ上のファイルシステムを使ってシングルスレッドで動きます。ワーカーも OPFS もありません。',
    'Android builds link whole archives: unused code is not dropped there.':
        'Android のビルドはアーカイブ全体をリンクします。使われないコードもそこでは削除されません。',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'iOS と macOS のビルドには Mac 上の Xcode が必要で、iOS ではさらに CocoaPods も必要です。それらのプラットフォーム向けの Rust にはローカルの cargo が必要です。WASI コマンドには PATH 上の wasmtime が必要です。',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'crossbind は、パフォーマンスを一般的に保証するものではありません。速度は、処理の内容、実行環境、ネイティブとの境界を越えるデータによって変わります。JIT で動く JavaScript の手書きのループが、Wasm の同じアルゴリズムに匹敵することもあります。[公開している比較](/compare/)には、計測方法と生データも載せています。',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 はベータ版です。最初の安定版リリースまで、プレリリースには互換性の保証がありません。',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        'すべてのオプションと既定値は、[設定](/reference/config/crossbind-config/)、[Runtime API](/reference/js/init-native/)、[CLI](/reference/cli/) にあります。',
    'Where to next': '次のステップ',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[クイックスタート](/guide/quick-start/)：空のフォルダーから、動くアプリまで。',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[チュートリアル](/tutorial/)：ブラウザーで動く短いステップ。インストールは不要です。',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.':
        '[C++](/guide/cpp/)：ヘッダーファイルが従うルールと、型の対応表。',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[トラブルシューティング](/guide/troubleshooting/)：よくあるエラーとその修正方法。',
    Guide: 'ガイド',
    Platform: 'プラットフォーム',
};
