// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Japanese, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'プロジェクトのネイティブコードを、プラットフォーム、アーキテクチャ、ランタイムごとにコンパイルします。',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` はプロジェクトのネイティブコードをコンパイルします。バンドラーのプラグインと React Native が代わりに実行します。',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`、`wasi`、`android`、`ios`、`darwin`、`linux`、`linuxmusl`、`win32`、またはこのマシンのデスクトップのプラットフォームを表す `host`。',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`、`wasi`、`android`、`ios`。デスクトップのプラットフォームは指定した場合にだけビルド',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`、`wasm64`、`arm64-v8a`、`x86_64`、`iphoneos`、`iphonesimulator`、`arm64`、`x64` のいずれか。',
    'every arch but `wasm64`': '`wasm64` 以外のすべてのアーキテクチャ',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st`（シングルスレッド）か `mt`（マルチスレッド）。',
    both: '両方',
    '`release` or `debug`.': '`release` か `debug`。',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        '作るバイナリ：`browser`、`edge`、`node`、`native`、`wasi`、`http`、`app`。下記を参照してください。',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`crossbind.config.js` の `target.runtimeEnv`。なければアーカイブのみ',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        '`all` の依存関係、または指定したもの（コンマ区切り）を、ソースから `.crossbind/deps/` にビルドします。`CROSSBIND_REBUILD_DEPS` も同じことをします。',
    'the prebuilt dependencies': 'ビルド済みの依存関係',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'アプリの JavaScript がインポートするものを `browser` モジュールに JavaScript にバインドし、`browser/imports.json` を書き出します。playground のように、インポートを自分で解決するページ向けです。バンドラーを使う場合はプラグインがこれを行います。',
    'a `browser` module binds only the headers in `paths.native`': '`browser` モジュールは `paths.native` のヘッダーファイルだけをバインド',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'リストを取るオプションは、コンマ区切りでも繰り返しでも指定できます：`-p darwin,linux` または `-p darwin -p linux`。すべての組み合わせがあるわけではありません：`android`、`ios`、デスクトップのプラットフォームは `mt` でしかビルドせず、`wasi` と `edge` はシングルスレッドで、`ios` と `darwin` は Mac でしかビルドしません（ほかの場所ではスキップされます）。',
    'What `-e` makes on each platform:': '各プラットフォームで `-e` が作るもの：',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        '`wasm` では：`browser`、`edge`、`node` が、それぞれモジュールとそのローダーを作ります。',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'デスクトップのプラットフォームでは：`node` は Node-API のアドオンを、`native` は実行可能ファイルを作ります。',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        '`wasi` では：`wasi` はコマンドを、`http` は wasi:http のコンポーネントを作ります。',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'どのアプリのプラットフォームでも：`app` はページのないアプリを作り、ページは `app build` が追加します。`darwin`、`linux`、`win32` ではアプリそのもの、`ios` と `android` では Xcode や Gradle のプロジェクトです。',
    'Android and iOS take no other value: React Native links their archives.':
        'Android と iOS はほかの値を取りません：React Native がそのアーカイブをリンクします。',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        '詳しくは[ブラウザー](/guide/browser/)、[Node.js](/guide/node/)、[実行可能ファイル](/guide/executables/)を参照してください。',
    '**What it touches:**': '**影響する範囲：**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        '各手順は、固定したツールチェーンのイメージのコンテナーの中か、[リモートビルド](/guide/remote-builds/)が送る先で実行されます。`ios` と `darwin` は Mac の Xcode でコンパイルします。',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        '`.crossbind/` のキャッシュ、出力フォルダー（`paths.output`、既定では `.crossbind/build`）、`~/.crossbind/cache/` の共有キャッシュに書き込みます。共有キャッシュは、ビルドが実行されていなければいつでも削除でき、その後 `DOCKER_EXEC` のコンテナーは作り直されます。',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Conan のパッケージやクレートを使うプロジェクトでは、設定の隣に `conan.lock` と `crossbind.cargo.lock` ができます。',
    'It downloads the crates, Conan packages and sources a build needs.': 'ビルドに必要なクレート、Conan のパッケージ、ソースをダウンロードします。',
};
