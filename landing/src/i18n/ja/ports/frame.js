// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Japanese, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`、シングルスレッドとマルチスレッド',
    '`arm64-v8a` devices and the `x86_64` emulator': '`arm64-v8a` のデバイスと `x86_64` のエミュレーター',
    '`arm64` devices and simulators': '`arm64` のデバイスとシミュレーター',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` と `x64`、macOS 11 以降',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` と `arm64`、glibc 2.28 以降',
    'Linux (musl)': 'Linux（musl）',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` と `arm64`、musl 1.2.5 以降',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` と `arm64`、Windows 10 以降',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`、シングルスレッド',
    'Built for': 'ビルド対象',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'ブラウザーで動きます。Node.js とエッジの実行環境も同じパッケージを使います。ビルド対象：{builds}。',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'crossbind 本体はバンドラーのプラグインと一緒に入ります。Vite、Webpack、Rspack、Rsbuild、Rollup、esbuild、Bun、Next.js については[バンドラープラグイン]({href})を参照してください。',
    'Prebuilt addon': 'ビルド済みアドオン',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'ビルド済みパッケージはビルド不要です。npm がそのマシン用のアドオンをインストールし、すべてのバインディングがエクスポートになります。',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        '`-wasm` パッケージは Node.js でも動きます。すべてのプラットフォームで 1 つのファイルで、ネイティブのビルドも要りません。crossbind を通して Node を起動すると、ネイティブのインポートが変わるたびにビルドします。',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        'デプロイしたアプリが起動時に使うビルドについては [Node.js]({href}#wasm) を参照してください。',
    'With C++ of your own': '独自の C++ を使う場合',
    'Build the addon': 'アドオンのビルド',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        '独自のヘッダーファイルとライブラリが 1 つのアドオンにビルドされます。リリースするプラットフォームのパッケージをインストールすると、アドオンとそのローダー `dist/<name>.native.cjs` が `dist` に出力されます。',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` はこのマシンのプラットフォーム向けにビルドします。全体の流れは [Node.js]({href}#addon) にあります。',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers と、そのモデルに従うエッジの実行環境は、`-wasm` パッケージを Worker も OPFS もなしにシングルスレッドで実行します。Worker にはバンドラーのプラグインがないので、`src/native` に置いた独自のヘッダーファイルを通して {name} を使います。',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        '無料の Worker では 1 リクエストあたりの CPU 時間が 10 ms で、どのプランでも Worker のサイズに上限があります。ライブラリの `.wasm` がその上限に収まるか確認してください。残りは[エッジ]({href}#cloudflare-workers)にあります。',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin、wasmCloud、`wasmtime serve` は、`wasi:http/handler` をエクスポートする HTTP コンポーネントを実行します。`src/native` に置いた独自のハンドラーに、`-wasi` パッケージの {name} をリンクしたものです。',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'ハンドラーは各リクエストを本文全体とともに受け取ります。できることと、まだできないことは[エッジ]({href}#http)にあります。',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Electron のメインプロセスは、Node.js と同じ Node-API アドオンを、Electron のバージョンごとに再ビルドせずに読み込みます。メインプロセスで読み込み、結果を IPC でウィンドウに渡してください。ウィンドウには Node.js がありません。',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "パッケージ化したアプリでは、ネイティブコードが読めるように、アドオンとそのデータを asar アーカイブの外に置きます。electron-builder では `asarUnpack: ['node_modules/@crossbind/**']` です。セットアップ全体は [Electron]({href}) にあります。",
    'Built for {platform} {builds}.': 'ビルド対象：{platform} {builds}。',
    'Built for {platform} {builds}, and {other} {otherBuilds}.': 'ビルド対象：{platform} {builds}、{other} {otherBuilds}。',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'Expo を含む全体の流れは [React Native]({href}) のページにあります。',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        '{name} 自身のコマンドラインツールをそのまま実行するか、独自のプログラムをビルドします。`src/native` に `main(int, char**)` を置き、{name} を依存関係にして、ネイティブの実行可能ファイルか WASI コマンドとしてビルドします。',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        '独自のプログラム：`src/native` に `main(int, char**)` を置き、{name} を依存関係にして、ネイティブの実行可能ファイルか WASI コマンドとしてビルドします。',
    'Prebuilt tools': 'ビルド済みツール',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'アップストリームのコマンド 1 個が、`wasm32-wasip3` 向けにビルドされた npm の実行可能ファイルとしてリリースされています。必要なのは `PATH` 上の `wasmtime` だけで、コンパイラーは要りません（[実行可能ファイル]({href}#tools)を参照）。',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'アップストリームのコマンド {count} 個が、`wasm32-wasip3` 向けにビルドされた npm の実行可能ファイルとしてリリースされています。必要なのは `PATH` 上の `wasmtime` だけで、コンパイラーは要りません（[実行可能ファイル]({href}#tools)を参照）。',
    'All {count} commands': '全 {count} 個のコマンド',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` はこのマシンのプラットフォーム向けに、`-p linux,linuxmusl,darwin,win32` は 4 つすべてに向けてビルドします。musl の実行可能ファイルは完全に静的です。',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[サンプルにあるコマンドラインツール](#{id})は、この方法でビルドした完全なプログラムです。',
    'With your own build system': '独自のビルドシステムを使う場合',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        '各プラットフォームのパッケージは、`dist/prebuilt/<platform>-<arch>-mt-release` の下にヘッダーファイル、静的アーカイブ、pkg-config ファイルを同梱しています。その `lib/pkgconfig` を `PKG_CONFIG_PATH` に加えるか、アップストリームが CMake の設定をインストールする場合はツリーを `CMAKE_PREFIX_PATH` に加えます。C++ ライブラリと、それをリンクするものには、`-stdlib=libc++` を付けた clang が必要です。ルールは[実行可能ファイル]({href}#archives)にあります。',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'それぞれ、小さな C++ のヘッダーファイルと、それを呼び出す JavaScript、そしてサイトのビルド時に出力された内容です。**JavaScript のみ**のタブは、C++ ファイルなしで {name} 自身のヘッダーファイルを使って同じことをします。最後の 1 つは、WASI 向けにビルドした完全な C++ プログラムです。',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'それぞれ、小さな C++ のヘッダーファイルと、それを呼び出す JavaScript、そしてサイトのビルド時に出力された内容です。**JavaScript のみ**のタブは、C++ ファイルなしで {name} 自身のヘッダーファイルを使って同じことをします。',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'それぞれ、小さな C++ のヘッダーファイルと、それを呼び出す JavaScript、そしてサイトのビルド時に出力された内容です。最後の 1 つは、WASI 向けにビルドした完全な C++ プログラムです。',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'それぞれ、小さな C++ のヘッダーファイルと、それを呼び出す JavaScript、そしてサイトのビルド時に出力された内容です。',
    'Setup for the JavaScript only examples': 'JavaScript のみのサンプルの設定',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'JavaScript から直接インポートする場合、現時点ではヘッダーファイルにこの設定が必要です。理由はコメントに書いてあります。',
    '{summary}. Prebuilt for {targets}.': '{summary}。{targets} 向けにビルド済みです。',
    'no published target yet': '公開済みのターゲットはまだありません',
    '{summary}.': '{summary}。',
    'Port recipe': 'ポートのレシピ',
    'Upstream source': 'アップストリームのソース',
    'Web and Node.js': 'Web と Node.js',
    'WASI library': 'WASI ライブラリ',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'ビルド済みの C と C++ のライブラリ。それぞれ固定したアップストリームのソースからコンパイルし、{targets}、{last} 向けにリリースしています。',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'ビルド済みの C と C++ のライブラリ。それぞれ固定したアップストリームのソースからコンパイルし、{last} 向けにリリースしています。',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'ビルド済みの C と C++ のライブラリ。それぞれ固定したアップストリームのソースからコンパイルしています。',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        'Web、Node.js、iOS、Android、WASI 向けにビルド済みの {libraries} 個の C と C++ のライブラリと、そのうち {tools} 個のライブラリのコマンドラインツール（npm の実行可能ファイル）。',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        'そのうち {count} 個は、wasmtime で動く npm の実行可能ファイルとしてコマンドラインツールもリリースしています（[実行可能ファイル]({href}#tools)を参照）。',
};
