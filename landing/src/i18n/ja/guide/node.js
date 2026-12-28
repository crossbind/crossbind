// The guide's "Node.js" page (src/guide/pages/node.js) in Japanese, keyed by its English.
export default {
    "Bun and Deno":
        "Bun と Deno",
    "After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.":
        "アドオンをビルドしたら、生成されたフックを事前に読み込んでヘッダーと Rust モジュールをインポートします。この例では Apple シリコン搭載の Mac を使います。Deno の FFI アクセスは使用するマシン用の `.node` ファイルにだけ許可してください。",
    'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.':
        '既存のアドオンを [Lambda](/reference/config/crossbind-config/#lambda) または [Vercel](/reference/config/crossbind-config/#vercel) で使うには `prebuilt` を指定します。`@crossbind/extension-node-addon/functions` からの既存のインポートも引き続き使えます。',
    "Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.":
        "`crossbind doctor` を実行してハンドラーとそのインポートを確認します。Lambda では `PATH` に `zip` も必要です。",
    'Lambda and Vercel functions':
        'Lambda と Vercel の関数',
    'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.':
        'glibc を使う Linux 向けに Node.js 24 の関数をビルドします。`crossbind build -b release` を実行すると、アーキテクチャごとに Lambda 用の ZIP ファイルと Vercel 用のディレクトリが作成されます。関数を実行する CPU に合ったファイルを選んでください。',
    'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).':
        'Lambda 用には `index.mjs` から `handler` をエクスポートし、Vercel 用には `serve.mjs` から HTTP ハンドラーをデフォルトエクスポートします。ローカルのヘッダーファイルと Rust ファイルは通常どおりインポートします。[ビルドでバンドルできる依存関係](/reference/config/crossbind-config/#function-dependencies)を確認してください。',
    'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.':
        '実行時にファイルを読み込むパッケージは依存関係として宣言し、必要なファイルをパッケージのインストール先ディレクトリからの相対パスで列挙してください。ビルド時にパッケージの `package.json` が出力に含まれ、`{arch}` は `arm64` または `x64` に置き換えられます。CPU ごとに、glibc を使う Linux 向けの Node-API バイナリを用意してください。ハンドラー内の `import(name)` に指定できるのは、一覧にあるパッケージ名だけです。',
    'The build creates the files locally. It does not deploy them.':
        'ビルドではファイルをローカルに作成します。デプロイは行いません。',
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Node.js で C++ を WebAssembly として、またはネイティブの Node-API アドオンとして実行し、ヘッダーファイルを直接インポートします。',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js は C++ を 2 つの方法で実行します。すべての OS に共通の 1 つの `.wasm` ファイルである WebAssembly か、プラットフォームごとにビルドしたネイティブコードである Node-API アドオンです。どちらも `initNative()` の契約を守るので、同じアプリのコードがどちらでも動きます。',
    'Which one': 'どちらを選ぶか',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Node-API アドオン',
    'one `.wasm` and a loader, for every OS and CPU': '1 つの `.wasm` とローダー。すべての OS と CPU 向け',
    'a `.node` file per platform, and a loader that picks one': 'プラットフォームごとの `.node` ファイルと、その中から 1 つを選ぶローダー',
    'Built on': 'ビルドする場所',
    'any machine with Docker': 'Docker がある任意のマシン',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'Linux と Windows のアドオンは任意のホストの Docker で、macOS のアドオンは Mac で',
    '`m.FS` reads and writes the host disk': '`m.FS` がホストのディスクを読み書きする',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ が OS を直接使う。`m.FS` はない',
    Threads: 'スレッド',
    '`-t mt` runs pthreads, with no setup': '`-t mt` で pthreads が動く。セットアップ不要',
    'one Node environment per process, so no `worker_threads`': '1 つのプロセスに 1 つの Node 環境なので、`worker_threads` は使えない',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'アドオンを選ぶのは、[Electron](/guide/electron/) のメインプロセス、ネイティブのメモリやシステムへのアクセス、何もビルドせずにビルド済みのライブラリを使いたいときです。自動的に速くなるわけではありません。アドオンのほうが速い呼び出しもあれば、wasm のほうが速い呼び出しもあります（[計測結果](/guide/performance/#speed)）。切り替える前に、手元の処理で計測してください。',
    'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:':
        '`crossbind` をインストールし、`outDir` を `dist` に向けて、`-o node` でビルドします：',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.':
        'ローダー `dist/my-app-wasm-wasm32-st-release.node.js` は CommonJS なので、`require` でも `import` でも読み込めます。Node.js はモジュールをワーカーなしで実行するので、呼び出しは同期的です。[`-sJSPI`](/reference/bindings/cpp/#jspi) でリンクしたモジュールでは、呼び出しは Promise を返します。',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "同じビルドで `dist/node/wasm.mjs` も書き出されます。これはバインドされたすべての名前を直接エクスポートします：`import { initNative, Native } from '../dist/node/wasm.mjs'`。",
    'Import headers directly': 'ヘッダーファイルを直接インポートする',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Node.js のアプリも、バンドラーを使うアプリと同じようにネイティブコードをインポートできます：独自のヘッダーファイル、ライブラリのヘッダーファイル、`conan:` のヘッダーファイル、`.rs` ファイル、`cargo:` のクレート。',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        '開発中は、`crossbind/node/dev` を通して Node を起動します。ネイティブのソース、設定、インポートが変わっていれば、アプリの起動前にビルドします。2 行目は、`src/native` のファイルが変わったときにアプリの再起動も行います：',
    '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -o node` はソースからこれらのインポートを見つけてバインドし、それらを提供するフック `dist/node/wasm.register.mjs` を書き出します。デプロイしたアプリはそれを使って起動し、crossbind を必要としません：',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        '実行時に計算するモジュール指定子のように、ビルドが見ていないインポートは、もう一度ビルドするまで失敗します。ヘッダーファイルの `require()` も動きます。`initNative()` が解決された後で、その名前を読んでください。',
    'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:':
        'ビルドは、`node_modules`、`dist`、`build`、`target`、`ios`、`android`、`Pods`、ドットで始まるフォルダーの外にある独自の `.js`、`.mjs`、`.cjs`、`.ts`、`.mts`、`.cts` ファイルから、文字列リテラルを使った `import`、`export … from`、`import()`、`require()` を読み取ります。そこから：',
    'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.':
        '前回のビルドの後に初めてインポートした名前（依存関係の定数や関数）があると、再びビルドするまで、Node はそのインポートで `does not provide an export named` を出して停止します。',
    'A `cargo:` or `conan:` import that the config does not declare fails the build.':
        '設定で宣言していない `cargo:` や `conan:` のインポートがあると、ビルドは失敗します。',
    'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.':
        'Node はファイルの存在を確認するので、相対パスのインポートには、アプリの実行時にディスク上にそのファイルが必要です。パッケージ、`conan:`、`cargo:` のインポートには必要ありません。',
    '`require()` takes the whole module, so the header binds every constant and function it has.':
        '`require()` はモジュール全体を取り込むので、ヘッダーファイルはそのすべての定数と関数をバインドします。',
    'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.':
        'ソースがネイティブのものを何もインポートしないビルドは、フックを書き出さず、以前のビルドが書き出したフックを削除します。',
    '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.':
        '`crossbind/node/dev` はビルドの出力を stderr に書き出し、失敗したビルドはそのエラーでアプリを停止させます。何も変わっていない場合の起動にかかるのは数十ミリ秒です。実行中のプロセスは、読み込んだバイナリを差し替えられません：アプリの実行中に追加したネイティブのインポートには再起動が必要で（`--watch` が再起動します）、その場で再ビルドした依存関係には `crossbind build` が必要です。Node 自体を起動するコマンドには、`NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"` としてフックを渡します。',
    'Files and threads': 'ファイルとスレッド',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` はホストのファイルシステムです：C++ は `process.cwd()` からの相対パスで実際のパスを開き、`/memfs/` はメモリ上にあります。ライブラリが読むデータファイルは `dist/data` に置かれるので、ローダーと一緒に配布してください。マルチスレッドのモジュールにするには `-t mt` でビルドします。Node はセットアップなしでそれを実行しますが、最初の `initNative()` はワーカースレッドの起動を待つため時間がかかります。`dist/node/wasm.mjs` が対応するのはシングルスレッドのビルドだけです。',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'アドオンは Node のプロセスの中のネイティブコードです。プラットフォームとアーキテクチャごとの `.node` ファイルと、正しいものを選ぶ CommonJS のローダー（Linux では C ライブラリでも選びます）から成ります。',
    Prebuilt: 'ビルド済み',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        '各ライブラリは、アドオンを `@crossbind/extension-<name>-standalone-napi` としてビルド済みで公開しています。ビルドも Docker も crossbind も不要です。npm はそのマシン向けのアドオンだけをインストールします。これらのパッケージには Node.js 22.12 以降が必要です。',
    'Your own addon': '独自のアドオン',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "アプリに独自の C++ がある場合はアドオンをビルドします。`crossbind` の隣に Node-API ホストをインストールし、設定の `outDir: 'dist'` はそのままにして、`-p host` でこのマシンのプラットフォーム向けにビルドします：",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).':
        'これにより、アーキテクチャごとのアドオン（`dist/my-app.darwin-arm64.node` など）、ローダー `dist/my-app.native.cjs`、バインドしたすべての名前を持つ `dist/node/napi.mjs`、`dist/data` 内のライブラリのデータファイルが書き出されます。デバッグビルド（`-b debug`）は `my-app.native.debug.cjs` と `.debug.node` のアドオンを書き出します。ライブラリには `@crossbind/extension-zlib-linux` のようなデスクトップ向けパッケージが必要で、それらは `crossbind add -p` がインストールします：[ビルド済みライブラリ](/guide/prebuilt-libraries/)を参照してください。',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'インポートのフックも同じように動きます。`@crossbind/core-embind-napi` をインストールすると、`crossbind/node/dev` は wasm の代わりにアドオンをビルドし、デプロイしたアプリは `--import ./dist/node/napi.register.mjs` で起動します。',
    'Runs on': '動作環境',
    "a Mac with Xcode's command line tools": 'Xcode のコマンドラインツールがある Mac',
    'macOS 11 or later': 'macOS 11 以降',
    'any host, in Docker': '任意のホスト（Docker の中）',
    'glibc 2.28 or later': 'glibc 2.28 以降',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 以降（Alpine 3.21 以降）',
    'Windows 10 or later': 'Windows 10 以降',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.":
        '`-p host` はこのマシンのプラットフォームを選びます（Linux では C ライブラリによって `linux` か `linuxmusl`）。`-p macos,linux,linuxmusl,windows` は 4 つすべてを、それぞれ arm64 と x64 向けにビルドします。Mac は自身のアドオンを Docker なしでビルドします。',
    "A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system's. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.":
        'Linux と Windows のアドオンは C++ のランタイムを含み、macOS のアドオンはシステムのものを使います。Windows のアドオンには mingw-w64 のランタイムと winpthreads の一部も含まれ、そのライセンスは配布時にライセンス表示を求めます：`crossbind licenses --platform windows --notices` がそれを一覧表示します。',
    "Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine's Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.":
        'Rust（`.rs` ファイルや `cargo:` のクレート）は、Linux と Windows 向けには Docker の中でビルドされます。macOS のアドオンでは、このマシンの Rust と各アーキテクチャの cargo のターゲットでビルドします（arm64 の Mac なら `rustup target add x86_64-apple-darwin`）。',
    'Publish addons as packages': 'アドオンをパッケージとして公開する',
    'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:':
        'マシンに必要なアドオンだけを npm がインストールするようにライブラリを公開するには、`@crossbind/extension-<name>-standalone-napi` パッケージと同じように分割します：',
    'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.':
        '公開するプラットフォームごとに 1 つのパッケージを、`my-lib-linux-x64` のように `<package>-<platform>-<arch>` という名前で作ります。このパッケージは `os`、`cpu`、Linux では `libc` を設定し、`main` で `dist` 内のアドオンを指し、自分でそれをビルドします：`crossbind build -p linux -a x64 -o node-addon -b release`。その `crossbind.config.js` は、ユーザーがインストールするパッケージと同じものをバインドします。',
    'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.':
        'ユーザーがインストールするパッケージは、それらを `optionalDependencies` に記載します。そのビルド `crossbind build -p <platforms> -o node-addon -b release` はアドオンをリンクせず、ローダー、型を含む `dist/node/napi.mjs`、データを書き出します。',
    "List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package's `LICENSE`, `sbom.cdx.json` and `license` field.":
        '公開するプラットフォームはいくつでも記載できます。どれにも該当しないマシンでは、`initNative()` はパッケージがアドオンを持つプラットフォームを示して拒否されます。`crossbind licenses -o node --package` は（1 つのプラットフォームなら `--platform <platform>` を付けて）、各パッケージの `LICENSE`、`sbom.cdx.json`、`license` フィールドを書き出します。',
    Limits: '制限',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**1 つのプロセスに 1 つの Node 環境。** アドオンは `worker_threads` のワーカーで再度読み込むことはできず、そこでの `initNative()` はエラーで拒否されます。',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.':
        '**Linux のアドオンは、ビルド対象の C ライブラリでしか読み込めない。** アプリが Alpine で動く可能性があるなら、`linux` と `linuxmusl` の両方を配布してください。ローダーがその中から選びますが、glibc 向けのアドオンを musl で手作業で読み込むと、プロセスがクラッシュします。',
    '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.':
        '**ブラウザー向けのビルドは Node では動かない。** `-o browser` のローダーは Web 専用にビルドされます。`-o node` でビルドしてください。',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        '完全なアプリ：{wasm}、{native}、{standalone}。それぞれテンプレートでもあります：`{create} my-app Backend Node.js WebAssembly`（最後の語を `Node-API` か `Standalone` にします）。',
    Output: '出力',
    Files: 'ファイル',
    Platform: 'プラットフォーム',
};
