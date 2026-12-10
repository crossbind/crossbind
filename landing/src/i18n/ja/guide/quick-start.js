// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Japanese, keyed by its English.
export default {
    'Quick start': 'クイックスタート',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        '前提条件、新規または既存のプロジェクトへの導入、C++ の最初の呼び出しを説明します。',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        '新しいプロジェクトを作成するか、既存のアプリに crossbind を追加します。どちらの場合も、バンドラーの設定の `crossbind()`、`crossbind.config.js`、JavaScript からインポートするヘッダーファイルがそろいます。',
    'Rather try it first?': 'まず試してみますか？',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        '[チュートリアル](/tutorial/)は、インストール不要でブラウザーで動きます。最初の関数から Rust やパッケージまで、短いステップで進みます。',
    Prerequisites: '前提条件',
    'The toolchains come as Docker images, so you need little on your machine:':
        'ツールチェーンは Docker イメージとして提供されるので、マシンに必要なものはわずかです：',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**：WebAssembly、WASI、Android のツールチェーン用です。最初のビルドでイメージを取得します。Docker がない場合は、[リモートビルド](/guide/remote-builds/)で別のマシンで実行できます。',
    '**Node.js 24.20+**.': '**Node.js 24.20 以上**。',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28 以上**：モバイルの場合のみ。',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** と **CocoaPods**：iOS の場合のみ、Mac 上で必要です。Xcode が Node.js を見つけられる必要があります。[React Native](/guide/react-native/#ios) を参照してください。',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Rust のツールチェーン**（`cargo` とプラットフォームのターゲット）：iOS や macOS で Rust を使う場合、または `RUNNER=LOCAL` の場合のみ。それ以外のビルドはイメージの中で cargo を実行します。[Rust](/guide/rust/) を参照してください。',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**：WASI の出力と、ビルド済みの `-standalone-wasi` ツールを実行する場合のみ。',
    'Set it up with a coding agent': 'コーディングエージェントでセットアップする',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Claude Code、Codex、Cursor、Copilot などのコーディングエージェントをお使いなら、この行を貼り付けてください。エージェントは[この手順](/agent/prompt.md)に従って crossbind のスキルをインストールし、プロジェクトに crossbind を追加して、JavaScript からの呼び出しを 1 つ確認します。',
    'Prefer to do it yourself? Keep going.': '自分で進めたい場合は、このまま読み進めてください。',
    'A new project': '新しいプロジェクト',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'プロジェクトの作成ツールが、`crossbind()` 付きのバンドラーと最初の `crossbind.config.js` を用意します。質問に答えてください。迷ったら Web、React、Vite を選びます。デスクトップやモバイルのアプリなら Desktop と App を選び、[アプリ](/guide/apps/)に従ってください。',
    'Arguments answer the prompts in order, for CI and scripts:': 'CI やスクリプト向けに、引数で質問に順に答えられます：',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'その後、インストールして開発サーバーを起動し、[最初の呼び出し](#first-call)に進んでください。',
    'An existing project': '既存のプロジェクト',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'crossbind をインストールし、バンドラーのプラグインに `crossbind()` を追加します。ここでは Vite を示します。Webpack、Rspack、Rsbuild、Rollup、esbuild、Bun、Next.js は[バンドラープラグイン](/reference/extension-options/tools/)に、Metro は [React Native](/guide/react-native/#metro) にあります。',
    'Versions on this page': 'このページのバージョン',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'ここのインストールコマンドは npm の `{tag}` タグに従います。このページのビルド時点では、`{brand}@{release}`（[変更履歴]({changelog})）と `create-crossbind@{creator}` でした。後で同じバージョンをセットアップするには、バージョンを固定します：',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` はプロジェクトのルートから `crossbind.config.js` を読みます。最小限の設定は `paths.config` を設定するもので、ほかのすべてのパスはそこから解決されます：',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'そのほかに指定できるもの：[設定](/reference/config/crossbind-config/)。',
    'Your first call': '最初の呼び出し',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'C++ は `src/native` に置きます。クラスをヘッダーファイルで宣言してください。バインダーが読むのはヘッダーファイルだけです。',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'アプリからヘッダーファイルをインポートして呼び出します。ヘッダーファイルのモジュールは `initNative()` をエクスポートし、1 回の呼び出しでインポートしたすべてのネイティブモジュールを開始します。ブラウザーではモジュールが既定で Web Worker の中で動くので、各呼び出しは Promise を返します。',
    'First build': '最初のビルド',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        '最初の `npm run dev` は Docker の中でコンパイルするので、しばらく時間がかかります。以降のビルドはキャッシュを再利用し、ヘッダーファイルを編集するとページが再読み込みされます。',
    'Build for production': '本番用のビルド',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'バンドラーのビルドが、`crossbind()` を通してリリースビルドをコンパイルします。',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        '別のプラットフォーム向けにビルドする場合は、それぞれのページがあります：[Node.js](/guide/node/)、[エッジ](/guide/edge/)、[Electron](/guide/electron/)、[アプリ](/guide/apps/)、[React Native](/guide/react-native/)、[実行可能ファイル](/guide/executables/)。',
    'Where to next': '次のステップ',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/)：バインドされるものと、C++ と JavaScript の型。',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[ビルド済みライブラリ](/guide/prebuilt-libraries/)：ライブラリをコンパイルする代わりに、ビルド済みのものを使います。',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[ファイル](/guide/files/)：ブラウザー、Node.js、エッジでファイルが置かれる場所。',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[トラブルシューティング](/guide/troubleshooting/)：最初のビルドが失敗したとき。',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'ここのインストールコマンドは npm の既定のタグに従います。このページのビルド時点では、`{brand}@{release}`（[変更履歴]({changelog})）と `create-crossbind@{creator}` でした。後で同じバージョンをセットアップするには、バージョンを固定します：',
};
