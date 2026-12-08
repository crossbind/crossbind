// The guide's "Node.js" page (src/guide/pages/node.js) in Japanese, keyed by its English.
export default {
    'Node.js': 'Node.js',
    'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.':
        'Node.js で C++ を WebAssembly として、またはネイティブの Node-API アドオンとして実行し、ヘッダーファイルを直接インポートします。',
    'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.':
        'Node.js は C++ を 2 つの方法で実行します。すべての OS に共通の 1 つの `.wasm` ファイルである WebAssembly か、プラットフォームごとにビルドしたネイティブコードである Node-API アドオンです。どちらも `initNative()` の契約を守るので、同じアプリのコードがどちらでも動きます。',
    'Which one': 'どちらを選ぶか',
    WebAssembly: 'WebAssembly',
    'Node-API addon': 'Node-API アドオン',
    Output: '出力',
    'one `.wasm` and a loader, for every OS and CPU': '1 つの `.wasm` とローダー。すべての OS と CPU 向け',
    'a `.node` file per platform, and a loader that picks one': 'プラットフォームごとの `.node` ファイルと、その中から 1 つを選ぶローダー',
    'Built on': 'ビルドする場所',
    'any machine with Docker': 'Docker がある任意のマシン',
    'Linux and Windows addons in Docker on any host, macOS addons on a Mac':
        'Linux と Windows のアドオンは任意のホストの Docker で、macOS のアドオンは Mac で',
    Files: 'ファイル',
    '`m.FS` reads and writes the host disk': '`m.FS` がホストのディスクを読み書きする',
    'C++ uses the OS directly; there is no `m.FS`': 'C++ が OS を直接使う。`m.FS` はない',
    Threads: 'スレッド',
    '`-r mt` runs pthreads, with no setup': '`-r mt` で pthreads が動く。セットアップ不要',
    'one Node environment per process, so no `worker_threads`': '1 つのプロセスに 1 つの Node 環境なので、`worker_threads` は使えない',
    "Take the addon for [Electron](/guide/electron/)'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.":
        'アドオンを選ぶのは、[Electron](/guide/electron/) のメインプロセス、ネイティブのメモリやシステムへのアクセス、何もビルドせずにビルド済みのライブラリを使いたいときです。自動的に速くなるわけではありません。アドオンのほうが速い呼び出しもあれば、wasm のほうが速い呼び出しもあります（[計測結果](/guide/performance/#speed)）。切り替える前に、手元の処理で計測してください。',
    'Install `crossbind`, point `paths.output` at `dist` and build with `-e node`:':
        '`crossbind` をインストールし、`paths.output` を `dist` に向けて、`-e node` でビルドします：',
    'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker.':
        'ローダー `dist/my-app-wasm-wasm32-st-release.node.js` は CommonJS なので、`require` でも `import` でも読み込めます。Node.js はモジュールをワーカーなしで実行するので、呼び出しは同期的です。',
    "The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from '../dist/node/wasm.mjs'`.":
        "同じビルドで `dist/node/wasm.mjs` も書き出されます。これはバインドされたすべての名前を直接エクスポートします：`import { initNative, Native } from '../dist/node/wasm.mjs'`。",
    'Import headers directly': 'ヘッダーファイルを直接インポートする',
    'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.':
        'Node.js のアプリも、バンドラーを使うアプリと同じようにネイティブコードをインポートできます：独自のヘッダーファイル、ライブラリのヘッダーファイル、`conan:` のヘッダーファイル、`.rs` ファイル、`cargo:` のクレート。',
    'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:':
        '開発中は、`crossbind/node/dev` を通して Node を起動します。ネイティブのソース、設定、インポートが変わっていれば、アプリの起動前にビルドします。2 行目は、`src/native` のファイルが変わったときにアプリの再起動も行います：',
    '`crossbind build -e node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:':
        '`crossbind build -e node` はソースからこれらのインポートを見つけてバインドし、それらを提供するフック `dist/node/wasm.register.mjs` を書き出します。デプロイしたアプリはそれを使って起動し、crossbind を必要としません：',
    'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.':
        '実行時に計算するモジュール指定子のように、ビルドが見ていないインポートは、もう一度ビルドするまで失敗します。ヘッダーファイルの `require()` も動きます。`initNative()` が解決された後で、その名前を読んでください。',
    'Files and threads': 'ファイルとスレッド',
    '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-r mt` for a multithreaded module, which Node runs with no setup; `dist/node/wasm.mjs` covers the single-threaded build only.':
        '`m.FS` はホストのファイルシステムです。C++ は `process.cwd()` からの相対パスで実際のパスを開き、`/memfs/` はメモリ上にあります。ライブラリが読むデータファイルは `dist/data` に置かれるので、ローダーに同梱してください。マルチスレッドのモジュールにするには `-r mt` でビルドします。Node はセットアップなしでそれを実行します。`dist/node/wasm.mjs` が対応するのはシングルスレッドのビルドだけです。',
    'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).':
        'アドオンは Node のプロセスの中のネイティブコードです。プラットフォームとアーキテクチャごとの `.node` ファイルと、正しいものを選ぶ CommonJS のローダー（Linux では C ライブラリでも選びます）から成ります。',
    Prebuilt: 'ビルド済み',
    'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.':
        '各ライブラリは、アドオンを `@crossbind/extension-<name>-standalone-napi` としてビルド済みで公開しています。ビルドも Docker も crossbind も不要です。npm はそのマシン向けのアドオンだけをインストールします。これらのパッケージには Node.js 22.12 以降が必要です。',
    'Your own addon': '独自のアドオン',
    "Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `output: 'dist'` in the config, and build this machine's platform with `-p host`:":
        "アプリに独自の C++ がある場合はアドオンをビルドします。`crossbind` の隣に Node-API ホストをインストールし、設定の `output: 'dist'` はそのままにして、`-p host` でこのマシンのプラットフォーム向けにビルドします：",
    'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/libraries/).':
        'これにより、アーキテクチャごとのアドオン（`dist/my-app.darwin-arm64.node` など）、ローダー `dist/my-app.native.cjs`、バインドしたすべての名前を持つ `dist/node/napi.mjs`、`dist/data` 内のライブラリのデータファイルが書き出されます。ライブラリには `@crossbind/extension-zlib-linux` のようなデスクトップ向けパッケージが必要で、それらは `crossbind add -p` がインストールします：[ビルド済みライブラリ](/guide/libraries/)を参照してください。',
    'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.':
        'インポートのフックも同じように動きます。`@crossbind/core-embind-napi` をインストールすると、`crossbind/node/dev` は wasm の代わりにアドオンをビルドし、デプロイしたアプリは `--import ./dist/node/napi.register.mjs` で起動します。',
    Platform: 'プラットフォーム',
    'Runs on': '動作環境',
    "a Mac with Xcode's command line tools": 'Xcode のコマンドラインツールがある Mac',
    'macOS 11 or later': 'macOS 11 以降',
    'any host, in Docker': '任意のホスト（Docker の中）',
    'glibc 2.28 or later': 'glibc 2.28 以降',
    'musl 1.2.5 or later (Alpine 3.21 and newer)': 'musl 1.2.5 以降（Alpine 3.21 以降）',
    'Windows 10 or later': 'Windows 10 以降',
    "`-p host` picks this machine's platform (on Linux, `linux` or `linuxmusl` by its C library); `-p darwin,linux,linuxmusl,win32` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker. To publish addons so npm installs only the one a machine needs, see [Publishing packages](/guide/publishing/#package-types).":
        '`-p host` はこのマシンのプラットフォームを選びます（Linux では C ライブラリによって `linux` か `linuxmusl`）。`-p darwin,linux,linuxmusl,win32` は 4 つすべてを、それぞれ arm64 と x64 向けにビルドします。Mac は自分のアドオンを Docker なしでビルドします。npm がマシンに必要なものだけをインストールするようにアドオンを公開する方法は、[パッケージの公開](/guide/publishing/#package-types)を参照してください。',
    Limits: '制限',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.':
        '**1 つのプロセスに 1 つの Node 環境。** アドオンは `worker_threads` のワーカーで再度読み込むことはできず、そこでの `initNative()` はエラーで拒否されます。',
    '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them.':
        '**Linux のアドオンは、ビルドしたときの C ライブラリでしか読み込めない。** アプリが Alpine で動く可能性があるなら、`linux` と `linuxmusl` の両方をリリースしてください。ローダーがその中から選びます。',
    '**The browser build does not run in Node.** A `-e browser` loader is built for the web only; build with `-e node`.':
        '**ブラウザー向けのビルドは Node では動かない。** `-e browser` のローダーは Web 専用にビルドされます。`-e node` でビルドしてください。',
    'Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.':
        '完全なアプリ：{wasm}、{native}、{standalone}。それぞれテンプレートでもあります：`{create} my-app Backend Node.js WebAssembly`（最後の語を `Node-API` か `Standalone` にします）。',
};
