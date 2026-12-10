// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Japanese, keyed by its English.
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
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        '出力（`lib<name>.a` と `<name>.xcframework`）と、ブラウザーのフォルダー `/opfs/<name>/` と `/memfs/<name>/` の名前になります。',
    'your package name, else `crossbindsample`': 'パッケージの名前、なければ `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        'ライブラリ、パッケージソース、言語、アプリの拡張機能。いずれもパッケージの `crossbind.extension.js` をオプション付きで呼び出したもので、`crossbind add` がインストールして登録します。ライブラリが使うライブラリも一緒に入り、マルチスレッドのライブラリがあるとビルドは `mt` になります（[スレッドとワーカー](/guide/threads/#mt)）。`cpp({ … })` は自分の C と C++ のヘッダーファイルをバインドし（[下記](#cpp)）、`cargo({ … })` には `cargo:` がインポートするクレートを、`conan({ … })` には `conan:` がインポートするパッケージを書きます：[Rust](/guide/rust/) と [Conan](/guide/conan/) を参照してください。拡張機能は、パッケージの `crossbind.extension.js` が返すのと同じ形のオブジェクトとして、設定の中に直接書くこともできます（[記述子と役割](/reference/extension-api/descriptor/)）。',
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'プロジェクトが除外するライブラリと拡張機能の名前：グラフがリンクするはずのライブラリ、グラフが持ち込む拡張機能、または `menu` のようにアプリが持つ crossbind 自身の拡張機能で、ページがそれについて呼び出すもの、そのコマンド、ストア、インストーラーも含めて除外します。それらのいずれかが読むアプリのオプションがあると、ビルドは停止します。ビルドしているプロジェクトでだけ読まれます。',
    none: 'なし',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "プロジェクトがレシピとは異なる方法でソースからビルドするライブラリの名前と、`zlib: { rebuild: true }` や `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }` のようなレシピのキー：[ソースからの再ビルド](/guide/prebuilt-libraries/#rebuild)と[ビルドのカスタマイズ](/guide/customizing-a-build/)を参照してください。作成者が除外したライブラリの feature もここに書き、`gdal: { features: { gpsbabel: { getBuildParams } } }` のように指定して、プロジェクトは gdal の呼び出しでそれを有効にします。ビルドしているプロジェクトでだけ読まれます：ライブラリ自身のビルドでは、依存関係を変更するものは報告され、npm が公開前に実行するビルドを停止させます。",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` は拡張機能をインストールして `extensions` に登録します。ライブラリの場合は、プロジェクトのターゲットのプラットフォームのパッケージもインストールします。拡張機能が持ち込む拡張機能も一緒に入り、この一覧から 1 つのグラフになります。そのルールは[グラフ](/reference/extension-api/libraries/#the-graph)にあります。',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "ライブラリの feature はその省略可能な部分です：`gdal({ features: ['jpeg2000'] })` のように一覧で有効にし、`{ curl: false }` で 1 つを無効にします。グラフが求めるものを欠くビルド済みのものは、宣言したすべての側が求めたものを含めて、ソースから一度ビルドされます。",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "パッケージソースは、パッケージをその呼び出しの引数として受け取ります：`conan` はバージョン、`'[>=1.3 <2]'` のような Conan の範囲、または `{ version, options }` を、`cargo` はバージョンか `{ version, features, defaultFeatures }` を受け取り、`rust` も一緒に持ち込みます。ライブラリや拡張機能も同じ方法で自身のパッケージを宣言し、各ソースは渡されたものをマージし、2 つが食い違う場合はプロジェクトが決めます。宣言されていない `conan:` や `cargo:` のインポートはビルドを停止させます。それぞれのオプション：[conan()](/reference/extension-options/conan/) と [rust() と cargo()](/reference/extension-options/rust/)。",
    Paths: 'パス',
    'Always `import.meta.url`.': '常に `import.meta.url`。',
    'The project root.': 'プロジェクトのルート。',
    'the folder of `config`, else the current folder': '`config` のフォルダー、なければ現在のフォルダー',
    'A root above the project, for a monorepo (see below).': 'プロジェクトより上のルート。モノレポ向け（下記を参照）。',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'C++ のソースのルート（**配列**）。その順序がインクルードの優先順位を決めます。`cpp()` は、その `paths` で別の指定がない限り、ここでヘッダーファイルと SWIG モジュールを探します。',
    'The build cache.': 'ビルドキャッシュ。',
    'The staging folder.': 'ステージングフォルダー。',
    'Where the built files go.': 'ビルドしたファイルの出力先。',
    'the same as `build`': '`build` と同じ',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.': '`CMakeLists.txt` のパス。レイアウトが異なる場合にだけ設定します。',
    'They resolve in this order:': '次の順序で解決されます：',
    'With `paths.config`, `paths.project` defaults to its folder.':
        '`paths.config` がある場合、`paths.project` の既定値はそのフォルダーです。',
    'A `paths.project` given resolves to an absolute path.': '指定した `paths.project` は絶対パスに解決されます。',
    'With neither, the project is the current folder.': 'どちらもない場合、プロジェクトは現在のフォルダーです。',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'そのほかのすべてのパス（`base`、`cache`、`build`、`output`、`native`、`cmake`）は、その後 `paths.project` を基準に解決されます。',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker からはプロジェクトフォルダーより上は見えません。モノレポでは、`base` をリポジトリのルートに向けます：',
    'C and C++ headers': 'C・C++ ヘッダーファイル',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        '自分のヘッダーファイルは `@crossbind/extension-cpp` の `cpp` を通じて JavaScript に公開されます。`crossbind add @crossbind/extension-cpp` がインストールして登録します。ヘッダーファイルを同梱するライブラリは cpp を一緒に持ち込むので、ライブラリのヘッダーファイルだけをインポートするプロジェクトはほかに何も登録しません。設定は呼び出しのオプションです：',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) には、すべてのオプションが既定値とともに記載されています。',
    Target: 'ターゲット',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` はビルドするものを絞り込みます。ほとんどのプロジェクトが設定するのは `runtime` だけです：`'st'`（既定）か `'mt'`。`mt` はホストへの要求が増えます。[スレッドとワーカー](/guide/threads/)を参照してください。",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "シングルスレッドの `'st'`、またはマルチスレッドの wasm である `'mt'`。マルチスレッドの wasm はブラウザーの本番環境で `SharedArrayBuffer`、つまり COOP/COEP ヘッダーを必要とします（[スレッドとワーカー](/guide/threads/)）。`extensions` に `'mt'` のライブラリがあると、これは `'mt'` になります。",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "ビルドが作るバイナリ：`'browser'`、`'edge'`、`'node'`、`'native'`、`'wasi'`、`'http'`、`'app'` のいずれか。通常は設定しません：バンドラーのプラグインが独自に選び、コマンドラインでは `-e` が 1 つ以上を選んでこの設定より優先されます。どちらもない場合、`crossbind build` は `<paths.output>/prebuilt/<target>/` に静的アーカイブだけを作ります。`'node'` は、`-p wasm` では wasm モジュール、`-p darwin`、`linux`、`linuxmusl`、`win32` では Node-API アドオンになり、`'native'` はそれら 4 つで実行可能ファイルになります。`-p wasi` では、`'wasi'` はコマンド、`'http'` は wasi:http のサービスコンポーネントです（[実行可能ファイルと WASI](/guide/executables/)）。`'app'` は、`-p darwin` か `linux` ではアプリのホスト、`-p ios` では Xcode プロジェクト、`-p android` では Gradle プロジェクトです。ここで設定すると、Vite プラグインのビルドもアプリのビルドになります（[アプリ](/guide/apps/)）。",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        '一部のターゲットだけの設定。エントリは、設定したすべてのフィールド（`platform`、`arch`、`runtime`、`buildType`、`runtimeEnv`）がターゲットと一致するときに適用されます。',
    'An entry applies where each of these it sets matches:': 'エントリは、指定した次の各項目がすべて一致する場合に適用されます：',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`、`'wasi'`、`'android'`、`'ios'`、`'darwin'`、`'linux'`、`'linuxmusl'`、`'win32'` のいずれか",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`、`'wasm64'`、`'arm64-v8a'`、`'x86_64'`、`'iphoneos'`、`'iphonesimulator'`、`'arm64'`、`'x64'` のいずれか",
    "`'st'` or `'mt'`": "`'st'` か `'mt'`",
    "`'release'` or `'debug'`": "`'release'` か `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`、`'node'`、`'edge'` のいずれか",
    'And its `specs`:': 'そして、その `specs`：',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'crossbind 自身がコンパイルするソースのためのコンパイラーフラグ（[上書きポイント](/reference/config/overrides/)）。',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'emcc の `-s` と `-O` のフラグ。wasm のみです。既定の `-O3` の後に付くので、`-Oz` や `-Os` が優先されます。',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "wasi のコマンドのリンクに追加するフラグ。プラットフォーム `'wasi'` のみです（[実行可能ファイルと WASI](/guide/executables/)）。",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "アドオン、実行可能ファイル、アプリのネイティブのリンクに必要なシステムライブラリ。`'wasm'` と `'wasi'` 以外のすべてのプラットフォームで使います。依存関係のフラグは合算されます。",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        '実行中のモジュールの環境変数。値は `(state, target)` の関数にでき、アプリの値は依存関係の値より優先されます。',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "`{ 'src-dir': 'dest-dir' }` のように、`.data` のプリロードに同梱するデータファイル。",
    '`.a` names left off the link line.': 'リンクの行から外す `.a` の名前。',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "プラットフォーム `'wasi'` では、`env` と `data` は `-bin` のコマンドのランナーの実行時の契約でもあります：データフォルダーは `--dir` の preopen に、`env` はゲストの環境になり、そこでは `_CROSSBIND_DATA_PATH_` がマウントされた `/data` を表します。",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        '最もよくある用途であるデータファイルの同梱には、専用のページがあります：[データファイル](/guide/data-files/)。',
    App: 'アプリ',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`extensions` の `app()` は、そのオプションでアプリ（`target: { runtimeEnv: 'app' }`）を記述します：名前、ID、アイコン、ウィンドウ、アプリを開くリンク、デバイスについて示す理由です。すべてのオプションは[アプリの設定](/reference/app/window/)にあります。`extensions` にはアプリのほかの拡張機能も、`updater({ url, publicKey })` のようにそれぞれオプション付きで並べます。",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        '`app()` に渡したオプションを crossbind も設定に登録された拡張機能も読まない場合、ビルドは停止します。',
    Export: 'エクスポート',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` が意味を持つのはパッケージを公開する場合だけです：パッケージの利用者が受け取るものを記述します。',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "C と C++ には `'cmake'`。Rust のクレートは代わりに `extensions` に `rust({ crate: '.' })` を登録します（[パッケージの公開](/guide/publishing-a-library/#rust)）。",
    'The `.a` basenames the build makes, one per entry.': 'ビルドが作る `.a` のベース名。エントリごとに 1 つ。',
    'The include and library folder names inside `dist`.': '`dist` の中のインクルードフォルダーとライブラリフォルダーの名前。',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        '既定では、生成されたブリッジのアーカイブだけが丸ごとリンクされ、ほかのアーカイブはすべてブリッジがたどるものだけに切り詰められます。`true` はすべてのアーカイブを丸ごとリンクします：アプリでは以前のレイアウトになり、パッケージ自身の設定では、静的初期化子から自身を登録し、決して除外してはいけないメンバーのために使います。',
    'A library of its own C++:': '独自の C++ のライブラリ：',
    'TypeScript output': 'TypeScript の出力',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` はバインディングをそのままの型にします。`'promise'` は、`initNative({ useWorker: true })` で動くアプリや、すべての呼び出しが後で解決されるほかの非同期のブリッジのために、生成されるすべての戻り値の型を `Promise<...>` で包みます。コンストラクターはどちらの場合も同期の型のままです：`await new X(...)` と書いてください。同期のランタイムでは何もせず、ワーカーでは必要です（[TypeScript](/reference/js/typescript/)）。",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'パッケージの作成者向け：公開ヘッダー全体に対して `.d.ts` を 1 つ書き出し、`package.json` を設定するので、`<pkg>/<any>.h` のインポートに型が付きます。',
    'The rest': 'その他',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'C と C++ のソースの拡張子。ヘッダーファイルと SWIG モジュールの拡張子は cpp が決めます（[上記](#cpp)）。',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'ここでは設定しないでください：ビルドのフックは [crossbind.build.js](/reference/config/crossbind-build/) に置き、それがマージされます。',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'ターゲットが有効かどうかの確認を上書きします。既定では、出力が存在するかどうかを確認します。',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "公開したパッケージのソースがある git のタグで、LGPL のライブラリの再リンクの手順が `{repository}/tree/{tag}` の形でリンクします。`{name}` と `{version}` はパッケージ自身のもので、リリースごとに一度タグを付けるプロジェクトは `'v{version}'` と書きます。タグは、リポジトリが公開されている場所に存在する必要があります。",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'npm のコマンドとしてのプロジェクト自身の WASI コマンド：`bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` は、`crossbind build -p wasi -e wasi` がビルドする `src/native` の `main()` を、npm のコマンド `wordfreq-wasi` にします。`paths: { output: \'dist\' }` と、`package.json` の `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` が必要です（[実行可能ファイルと WASI](/guide/executables/)）。',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'マシンの設定（ランナー、Xcode のチーム、ローカルの wasi-sdk）は、プロジェクトの設定ではなく `~/.crossbind/config.json` に置きます。複数の層で設定を変えられる場合は、最も高い層を使います：[上書きポイント](/reference/config/overrides/)を参照してください。',
    'Not in this file: runtime options': 'このファイルに書かないもの：実行時のオプション',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`crossbind.config.js` の `useWorker: true` は何もしません。実行時のオプションは `initNative` に渡します：',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'すべてのオプションは [Runtime API](/reference/js/init-native/#options) にあります。動作を最も大きく変えるもの：[スレッドとワーカー](/guide/threads/)と[ファイル](/guide/files/)。',
};
