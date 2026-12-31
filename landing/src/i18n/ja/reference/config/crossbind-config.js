// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Japanese, keyed by its English.
export default {
    Configuration: '設定',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'プロジェクトのルートにある crossbind.config.js または crossbind.config.mjs で、ビルドのデフォルトを設定します。',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'プロジェクトのルートにある `crossbind.config.js` または `crossbind.config.mjs` で、ビルドのデフォルトを設定します。ファイルはオブジェクトを 1 つエクスポートします。ランタイムのオプションは [initNative](/reference/js/init-native/) に属します。',
    'A browser project': 'ブラウザー向けのプロジェクト',
    'Project and extensions': 'プロジェクトと拡張機能',
    'Base name for files. Defaults to the package name without its scope.': 'ファイルのベース名。デフォルトはスコープを除いたパッケージ名です。',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        '拡張機能の記述子の配列、またはそれを返す `{ platform }` の関数。パッケージをインポートし、そのデフォルトエクスポートをオプションとともに呼び出します。',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "除外する拡張機能の名前（例：`['deb', 'zip']`）。必須のパッケージがあると、その選択が無効になることがあります。",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        '拡張機能の名前で[ライブラリの設定](/reference/config/overrides/)を変更します。',
    Directories: 'ディレクトリ',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'ネイティブのソースを含むフォルダー、またはフォルダーのリスト。パスはプロジェクトからの相対パスです。',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        '完成したファイルを置くフォルダー。デフォルトは `dist` です。Web ツールが `dist` に書き込むアプリには `release` を使います。2 つのディレクトリは、シンボリックリンクを通しても別々でなければなりません。',
    'C++ sources': 'C++ のソース',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "[C++ の拡張機能](/reference/extension-options/cpp/)に追加のディレクトリを渡します（例：`cpp({ headerDir: ['include'] })`）。",
    Targets: 'ターゲット',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        '名前またはリスト。組み込みの選択肢には `browser`、`edge`、`node`、`node-addon`、`executable`、`wasi-cli`、`wasi-http` があります。拡張機能は `app` や `react-native` などの出力を追加できます。',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'プラットフォームのリスト。このマシンには `host` を使うか、`macos`、`windows`、`linux`、`linuxmusl`、`ios`、`android`、`wasm`、`wasi` から選びます。',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'アーキテクチャ、配列、またはアーキテクチャを選ぶ関数。macOS アプリはデフォルトで arm64 と x64 を結合します。',
    'Select `st` or `mt`, or an array, for outputs that support a choice.': '選択できる出力には、`st` か `mt`、または配列を選択します。',
    'Settings that vary by target': 'ターゲットによって変わる設定',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        '以下の設定はターゲットの関数も受け取ります。`null` か `undefined` を返すと、そのターゲットでは設定がデフォルトのままになります。リテラルの設定には、宣言された型の値を与えてください。',
    'List of compiler arguments for project sources.': 'プロジェクトのソース用のコンパイラー引数のリスト。',
    'List of linker arguments.': 'リンカー引数のリスト。',
    'Map environment names to string values.': '環境変数の名前を文字列の値に対応付けます。',
    'Map data files to their destinations in the build.': 'データファイルを、ビルド内の配置先に対応付けます。',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "WASI プログラムに引き渡す名前、または `*` で終わるプレフィックス。`['*']` ですべての変数を許可できるのは、アプリケーションのプロジェクトだけです。",
    'Apps and stores': 'アプリとストア',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "複数のツールに設定ファイルがある場合に、ツールを名前で選びます。独自のビルドには、`['node', 'build.mjs']` のようなコマンドの配列を指定します。",
    'List of store names to use by default for upload, release and store commands.':
        'アップロード、リリース、ストアのコマンドがデフォルトで使うストア名のリスト。',
    'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.':
        '明示した `page` はすべてのページ出力に適用されます。省略すると、バンドラーと併用しながら静的出力ごとに独自の `source` を使えます。`files` には空白を含まない固定の ASCII ファイル名で正確な相対パスを列挙します。',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        '出力の拡張機能は、何を作るかを宣言します。アプリの ID と表示オプションは [app()](/reference/app/window/) で設定します。ライブラリのアーカイブとレシピの詳細は [library](/reference/extension-api/libraries/) で設定します。',
    QuickJS: 'QuickJS',
    'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.':
        '[QuickJS 拡張機能](/extensions/quickjs/)を使って、リリース版の実行ファイルを macOS 上でビルドするか、Linux ARM64 向けにビルドします。Rust ファイル、`quickjs_api` 名前空間に宣言を記述した C++ ヘッダー、またはその両方を指定してください。この例では、Apple シリコン搭載の Mac で Rust を使います。',
    'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.':
        'スクリプトは `42` を出力します。各スクリプトは独立したコンテキストで実行されます。C++ を使う場合は、`header` を `quickjs()` に追加し、ソースフォルダーを `nativeDir` に列挙します。',
    'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.':
        'QuickJS はキューにある Promise ジョブを実行します。トップレベルの `await` は外部イベントなしで完了する必要があります。',
    'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.':
        'QuickJS のソースアーカイブを保存するには、`CROSSBIND_QUICKJS_CACHE` に `node_modules` の外にあるディレクトリの絶対パスを指定します。既定のパスは `~/.crossbind/cache/quickjs` です。',
    'AWS Lambda': 'AWS Lambda',
    'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).':
        '[Lambda 拡張機能](/extensions/lambda/)は `index.mjs` をパッケージ化し、`index.handler` をエントリーポイントにします。別のソースファイルを使う場合は `handler` で指定します。[ソースからビルド](/guide/node/#functions)するには `prebuilt` を省略します。',
    'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.':
        'Lambda と Vercel の `prebuilt` にはプロジェクトルートからの相対パスでディレクトリを指定します。各 `{arch}` に `<name>.linux-<arch>.node` と `<name>.native.cjs` を置き、`data/` にファイルがあればそれも含めます。`<name>` はプロジェクト名に置き換えてください。',
    'Lambda and Vercel dependencies': 'Lambda と Vercel の依存関係',
    'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.':
        'インストール済みの依存パッケージでは、`import` または `require` がリテラルのパスで読み込む JavaScript と JSON をバンドルします。`#imports` は同じパッケージ内のファイルを指す必要があります。プロジェクトのコードから相対パスで `.json` ファイルをインポートすることはできません。',
    'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.':
        '実行時にファイルを読み込む、`require` のパスを組み立てる、または `__dirname` や `__filename` を使うパッケージには `runtimePackages` を使います。直接の依存関係ごとにパッケージからの相対ファイルパスを指定します。ビルド時に `package.json` が自動的に追加され、`{arch}` は対象の CPU アーキテクチャに置き換わります。',
    'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.':
        '`runtimePackages` に含まれる JSON ファイルを ESM でインポートするときは `with { type: \'json\' }` を使います。JSON がエクスポートするのは `default` だけです。',
    'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.':
        '仮想モジュール `crossbind/native` からバインディングをインポートできるのは、`prebuilt` でビルドしたハンドラーだけです。Node.js から直接読み込むことはできません。以下の例では `rustDouble` をエクスポートするアドオンを使います。',
    Vercel: 'Vercel',
    'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.':
        '[Vercel 拡張機能](/extensions/vercel/)は `serve.mjs` のデフォルトエクスポートを Node.js ランタイム向けにバンドルします。ソースファイルを変えるには `handler` を指定します。アーキテクチャごとに Build Output API v3 のディレクトリが作られます。',
    'Raspberry Pi': 'Raspberry Pi',
    'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.':
        '[Raspberry Pi 拡張機能](/extensions/raspberry-pi/)は Linux ARM64 用の全画面キオスクアプリを Debian パッケージとしてビルドします。`labwc: true` を指定すると設定の一部を別の `.labwc` ファイルに書き出し、自動起動の設定はそのままにします。既存アプリでバンドラーを使っている場合は、`piDeb()` を呼び出し、`without` を `["deb", "tar-gz"]` に設定します。',
    'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.':
        '`piKiosk()` では同期関数 `prepare(directory)` を使い、指定したファイルのコピーだけを編集します。',
    FreeBSD: 'FreeBSD',
    'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.':
        '[FreeBSD 拡張機能](/extensions/freebsd/)は FreeBSD amd64 上で Clang を使います。クロスコンパイルするには `clang`、`clang++`、`ld.lld` に `PATH` を通してください。`CROSSBIND_FREEBSD_SYSROOT` または `sysroot` オプションに、展開した FreeBSD 14.4 amd64 のベースシステムの絶対パスを指定します。',
    'Fastly Compute': 'Fastly Compute',
    'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.':
        '[Fastly 拡張機能](/extensions/fastly/)は HTTP ハンドラーをローカルでパッケージ化します。プロジェクト名は `fastly.toml` の名前と一致させてください。ビルド済みの Wasm モジュールを使う場合は、`_start` をエクスポートし、`fastly_http_resp.send_downstream` をインポートする必要があります。',
    'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.':
        'ビルド時に不足しているアーカイブをダウンロードし、ハッシュを検証してから `Fastly CLI 18.0.0` を実行します。C++ では `WASI SDK 35` も実行し、Rust では `wasm32-wasip1` の標準ライブラリも取得します。',
    'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.':
        '`npx crossbind build` を実行すると `handler.tar.gz` が作成されます。ソースからビルドする場合は、`fastly-cpp` を選ぶと `main.cpp` が、`fastly-rust` を選ぶと `main.rs` と `Cargo.toml`、`Cargo.lock` が使われます。パスを変更するには `cpp` または `rust` を指定し、追加のソースファイルは `inputs` に列挙します。',
    '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.':
        '`fastly-rust` には Rust 1.99.1 が必要です。キャッシュディレクトリを既定の `~/.crossbind/cache/fastly` から変更するには、`CROSSBIND_FASTLY_CACHE` に絶対パスを指定します。`CROSSBIND_FASTLY_OFFLINE=1` を設定すると、必要なアーカイブがない場合はビルドが停止し、Cargo は `--frozen` を使用します。',
    'Browser extensions': 'ブラウザー拡張機能',
    'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.':
        '[ブラウザー拡張機能パッケージ](/extensions/web-extension/)は、指定したファイルを `source` からコピーします。Manifest V3 のポップアップとサービスワーカーを含めてください。Firefox では、このワーカーをバックグラウンドスクリプトとして使います。拡張機能が実際に収集するデータを申告してください。',
    'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.':
        'Chrome と Firefox では `PATH` に `zip` を追加します。3 つのブラウザーすべてでオフラインプロファイルを使用します。`connect-src \'self\'` と `script-src \'self\' \'wasm-unsafe-eval\'` は例のとおりに設定してください。',
    'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.':
        '`npx crossbind build` を実行すると、2 つの ZIP ファイルと Firefox 用のソースアーカイブが作成されます。Xcode をインストールした macOS では、`safari` もインポートし、`safari` を `output` に、次の呼び出しを `extensions` に追加します。プロジェクトのルートに 1024 × 1024 ピクセルの PNG ファイルを用意してください。macOS 用と iOS 用のアプリはいずれも未署名です。',
    'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.':
        '3 つの拡張機能すべてで、`prepare(directory, context, manifest)` から作業用のファイルとマニフェストを編集できます。追加ファイルを列挙した `{ files: [...] }` を返します。',
    Figma: 'Figma',
    'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.':
        '[Figma 拡張機能](/extensions/figma/)は指定されたファイルを `figma/` にコピーします。`src/manifest.json` で `main` を `code.js` に、`ui` を `ui.html` に設定します。UI スクリプトに `new Uint8Array([/* crossbind.wasm */])` を 1 回だけ挿入します。',
    Obsidian: 'Obsidian',
    'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.':
        '[Obsidian 拡張機能](/extensions/obsidian/)は `manifest.json` の `id` をプラグインのフォルダー名に使います。`main.js` に `new Uint8Array([/* crossbind.wasm */])` を 1 回だけ挿入します。`styles.css` を使わない場合は `files` から外します。',
    'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.':
        'Figma と Obsidian の `wasm` には、`root` からの相対パス、またはビルドコンテキストを受け取って `Uint8Array` を直接または Promise 経由で返す関数を指定できます。スクリプトにバイト列がすでに含まれていれば `wasm` を省略します。',
    'VS Code': 'VS Code',
    'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.':
        '[VS Code 拡張機能](/extensions/vscode/)は `PATH` にある `vsce` を使って 2 つの VSIX パッケージを作成します。まず `package.json` の `main` と `browser` で指定したスクリプトをバンドルします。各パッケージにはそれぞれのスクリプトと `files` の共通ファイルが入ります。追加のアセットは `host` または `web` に列挙します。',
    'Build on macOS or Linux with `@vscode/vsce` 4.1.1.':
        'macOS または Linux で `@vscode/vsce` 4.1.1 を使ってビルドします。',
    'Adobe UXP': 'Adobe UXP',
    'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.':
        'macOS では [Adobe UXP 拡張機能](/extensions/uxp/)が Photoshop のマニフェスト v6 を読み込みます。`host.app` に `PS`、`host.minVersion` に `24.2.0` 以降のバージョン、`requiredPermissions.enableAddon` に `true`、`addon.name` に `counter.uxpaddon` を設定します。',
    'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.':
        '`files` でプラグイン内の各パスを `root` 配下のソースに対応付けます。`main` に `main.js` を指定し、`CROSSBIND_NODE_CHECK` が定義されている場合にのみ Node-API の登録処理を実行します。`npx crossbind build` を実行するとローカルテスト用の `dist/counter.node` が生成されます。Node のヘッダーが別の場所にある場合は `NODE_INCLUDE_DIR` を設定してください。',
    'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.':
        'Photoshop 用には `uxp` を選び、`UXP_HYBRID_SDK` に展開した SDK のパスを設定します。ビルド済みのファイルを使う場合は `cpp`、`headers`、`rust` を `prebuilt: "counter.uxpaddon"` に置き換えます。`dist/<id>/` のローカルプラグインには `mac/<arch>/counter.uxpaddon` が含まれます。`.ccx` のパッケージは別途作成します。',
    '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.':
        '`uxp-node` は Node.js でネイティブコードをテストします。プラグインは Photoshop で別途確認してください。',
    'Tizen TV / webOS TV': 'Tizen TV / webOS TV',
    'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.':
        '[TV 拡張機能](/extensions/tv/)は同じページを Samsung と LG 向けにパッケージ化します。プロジェクトのルートに `config.xml`、`appinfo.json`、正方形の PNG 画像を置きます。両方のマニフェストで `index.html` と `icon.png` を参照します。',
    'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.':
        'どちらの出力でも `manifest` に任意のパスを指定できます。生成したアセットは `prepare(directory, context)` から `{ files: [...] }` として返します。Tizen では `archive` でウィジェットのファイル名を指定します。',
    'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.':
        '`source: null` を指定すると、webOS は `page` で選択したページを再利用します。アセットを `files` に列挙し、`appinfo.json` の `exclude` は省略します。',
    'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.':
        '未署名の Tizen ウィジェットには `zip` と `unzip` が必要です。webOS の IPK には `ares-package` と `ares-config` の `tv` プロファイルが必要です。`npx crossbind build` を実行すると両方のアーカイブが作成されます。',
    'Android TV / Wear OS': 'Android TV / Wear OS',
    'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.':
        'Android TV と Wear OS では、プラットフォーム 36、Build Tools 37.0.0、NDK 30.0.16248370 を含む SDK のパスを `ANDROID_HOME` に設定します。JDK 17 以降と Gradle 9.8.1 をインストールしてください。Gradle はオフラインで実行されるため、依存関係をあらかじめキャッシュしておく必要があります。`npx crossbind doctor` でツールを確認します。',
    'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).':
        'macOS または Linux で対象のコマンドをオンラインで一度実行します。`prepare()` は Gradle の依存関係を `GRADLE_USER_HOME` (既定値 `~/.gradle`) にダウンロードします。',
    'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.':
        '`main` の下に `AndroidManifest.xml`、`java/`、`res/` と、必要に応じて `assets/` を配置します。`id` には Java の名前空間を使います。JNI のソースファイルを `cpp` に、追加のヘッダーを `headers` に列挙します。`library` の既定の名前は `screen` です。',
    'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.':
        '`arm64` を一度選択すると、両方の ABI 向けにビルドされます。各出力では `dist/` に `<name>-<output>.apk` と `<name>-<output>.aab` が生成され、テスト用のデバッグ鍵で署名されます。',
    'Android TV': 'Android TV',
    'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.':
        '[`app()`](/guide/apps/#config) と併せて `androidTV({ banner })` を使うと、アプリにテレビ専用のパッケージが加わります。バナーは 320 × 180 の PNG で、テレビはこれでアプリを表示します。',
    '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.':
        '`crossbind build -p android -o android-tv` はそのパッケージだけをビルドします。`<name>-android-tv.apk` と、アップロード鍵があれば `.aab` です。Android 12 以降で動作し、多くのテレビが唯一実行できる 32 ビットのコードも含みます。Google Play はこれをスマートフォン向けとは別に、TV のトラックで、独自のビルド番号で受け付けます。',
    'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.':
        '32 ビットのコードでは、`std::fstream` はファイルの 2 GiB より先へシークできず、`std::filesystem::resize_file` もファイルをそれより大きくできません。これは NDK の C++ ライブラリの制限です。そのようなファイルには `fopen` と `fseeko` を使ってください。',
    'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.':
        'ページで `@crossbind/extension-android-tv/page` の `takeArrows()` を呼ぶと、リモコンの矢印キーでコントロールからコントロールへフォーカスが移ります。ほかのデバイスでは何もしません。',
    'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:':
        '`app()` を使わない場合、拡張機能は自分の Android ソースからテレビ向けアプリをビルドします。準備は一度だけです：',
    'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.':
        'このアプリは API 31 以降の ARMv7 と ARM64 向けにビルドされます。マニフェストで `android.software.leanback` を必須、`android.hardware.touchscreen` を任意に設定し、`LEANBACK_LAUNCHER` カテゴリのアクティビティとバナーを宣言してください。',
    'Wear OS': 'Wear OS',
    'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.':
        '[Wear OS 拡張機能](/extensions/wear-os/)は API 33 以降の ARM64 と x64 向けにビルドします。マニフェストで `android.hardware.type.watch` を必須にし、`LAUNCHER` カテゴリのアクティビティを宣言して、`com.google.android.wearable.standalone` を `true` に設定してください。',
    SwiftUI: 'SwiftUI',
    'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.':
        'Mac に Xcode、選択した SDK、XcodeGen をインストールします。3 つのプラットフォームに対して `swiftui()` を一度だけ呼び出します。`swift` のファイル、`cpp` のソース、`header` のブリッジヘッダーは `root` からの相対パスで指定します。追加のヘッダーは `headers` に、アプリバンドルのルートにコピーするファイルは `resources` に指定します。',
    'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.':
        'OS の最低バージョンは各 SDK のバージョンが既定値です。`deployment` は全プラットフォームに適用されます。`resources` にはファイル名が重複しない個別のファイルを指定します。',
    'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.':
        '必要に応じて、`Cargo.lock` を含む `no_std` クレートのディレクトリを `rust` に指定します。オブジェクトファイルには未解決のシンボルが残っていてはいけません。Rust nightly と `rust-src` をインストールし、`CROSSBIND_APPLE_RUST_TOOLCHAIN` でツールチェーンを選択してください。',
    '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.':
        '`npx crossbind build` は `dist/<platform>/<arch>/` に `Counter.app` と `lib<sdk>-arm64.a` を書き込みます。実機用アプリは未署名で、シミュレータ用アプリにはアドホック署名が付きます。',
    visionOS: 'visionOS',
    'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.':
        '[visionOS 拡張機能](/extensions/visionos/)は実機に `xros`、シミュレーターに `xrsimulator` を使います。',
    tvOS: 'tvOS',
    'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.':
        '[tvOS 拡張機能](/extensions/tvos/)は Apple TV に `appletvos`、シミュレーターに `appletvsimulator` を使います。',
    watchOS: 'watchOS',
    'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.':
        '[watchOS 拡張機能](/extensions/watchos/)は Apple Watch に `watchos`、シミュレーターに `watchsimulator` を使います。ARM64 実機向けのビルドには watchOS 26.0 以降が必要です。',
    'HarmonyOS NEXT': 'HarmonyOS NEXT',
    'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.':
        '[HarmonyOS 拡張機能](/extensions/harmonyos/)は SDK を使わずに `dist/entry/` に ARM64 モジュールを用意します。各モジュールのキーがネイティブライブラリ名になります。ArkTS で `libcounter.so` と `librustcounter.so` をインポートしてください。ブリッジは `CROSSBIND_HARMONY_NAME` でモジュール名を受け取ります。',
    'Merge `dist/entry/` into an existing application module.':
        '`dist/entry/` は既存のアプリモジュールに統合します。',
    'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.':
        '`dist/arm64-v8a/*.so` をビルドするには `harmonyos-native` を選び、`OHOS_NDK_HOME` に SDK の `openharmony/native` ディレクトリを指定します。Rust には `aarch64-unknown-linux-ohos` ターゲットが必要です。独自の sysroot を使う場合は `OHOS_RUST_SYSROOT` を設定してください。HAP は DevEco Studio で別途ビルドします。アプリには SDK に対応する `libc++_shared.so` を含めてください。',
    'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.':
        'Node-API 7 でテストするには、出力に `harmonyos-node`、プラットフォームに `macos` または `linux` を選び、`arch: process.arch` を指定します。ブリッジでは `CROSSBIND_HARMONY_NODE` で Node 用のコードを選択します。CMake 3.18 以降でローカルテスト用の `dist/host/*.node` をビルドします。',
    Godot: 'Godot',
    'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.':
        '[Godot 拡張機能](/extensions/godot/)と対応するエクスポートテンプレートをインストールし、Godot で crossbind プラグインを有効にします。Gradle と [OpenXR](/reference/js/xr/#godot) を使う場合は、`godot()` のままにして ARM64 用 APK、または Google Play 用の App Bundle をエクスポートします。',
    'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.':
        'Android スマートフォン向けのこの設定には `arm64-v8a` と `x86_64` が含まれます。標準の APK テンプレートを使い、Gradle を無効にして、`package/unique_name` に `com.example.game` のような ID を明示的に指定します。',
    'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.':
        'JDK 17 と `python3` をインストールし、Build Tools 35 以降を含む SDK のパスを `ANDROID_HOME` に設定します。',
    'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.':
        'デバッグビルドとアップロード鍵のないリリースビルドでは、テスト用に署名した APK が生成されます。リリース用の APK と AAB を生成するには、[アップロード鍵](/guide/google-play/#upload-key)を設定し、`BUNDLETOOL_CLASSPATH` に bundletool の JAR とその依存関係を指定します。',
    'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.':
        'AAB には Godot 4.6.3 と対応するテンプレートを使用します。ビルドには 36 以上の `targetSdkVersion` と、それ以上の `compileSdkVersion` が必要です。',
    "For a TV, keep `godot()` and set `arch: ['arm64', 'arm']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.":
        "テレビ向けには `godot()` のまま `arch: ['arm64', 'arm']` を設定します。多くのテレビは 32 ビットのコードしか実行できないためです。プリセットでは `arm64-v8a` と `armeabi-v7a` を選択し、Gradle ビルドを使い、`gradle_build/min_sdk` を `31` に設定して、`package/show_in_android_tv` を有効にします。Google Play 向けには、プロジェクトの Android ビルドテンプレートのマニフェストに、バナーと、任意に設定した `android.hardware.touchscreen` を追加してください。",
    'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).':
        '他のターゲットを選ぶには `platforms` を変更します。macOS ではデフォルトでユニバーサルビルドが生成されます。Windows と Linux では、プリセットごとに `binary_format/architecture` で CPU アーキテクチャを 1 つ選びます（`x86_64` または `arm64`）。',
    'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.':
        'Linux と Windows の既定値は x64 です。ARM64 では `-a arm64` を指定し、プリセットの `binary_format/architecture` を `arm64` に設定します。CPU ごとにプリセットがあるプロジェクトでは、`-a` でプリセットが選ばれます。',
    'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.':
        'Xcode をインストールした Mac で、iOS プリセットに `application/export_project_only=true` と `application/bundle_identifier` を設定します。実機向けビルドでは未署名の `.xcarchive` が、シミュレータ向けビルドでは未署名の `.app` が生成されます。',
    'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.':
        'Godot 4.6.1 の iOS シミュレータ用テンプレートには `x86_64` のみが含まれます。`arm64` シミュレータには対応するテンプレートと GDExtension が必要です。',
    'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.':
        'Rust の依存関係には `arm64` シミュレータ用テンプレートが必要です。実機用のアーカイブだけをビルドするには `-a device` を使用します。',
    Unity: 'Unity',
    'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.':
        'macOS では、[Unity 拡張機能](/extensions/unity/)が Unity 6000.3 向けに C# スクリプトとネイティブライブラリをパッケージ化します。`libraries` の各キーがライブラリ名になります。C++ のソースファイル、単体の Rust ファイル、またはホストのアーキテクチャに合う `.dylib` を指定してください。',
    'The package `displayName` defaults to `assembly`.':
        'パッケージの `displayName` の既定値は `assembly` です。',
    'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.':
        '追加の C++ ヘッダーファイルは `headers` に、C# のテストは `tests` に列挙します。`npx crossbind build` を実行すると、アドホック署名を付けた `libcounter.dylib` を含む `dist/org.example.counter-1.0.0.tgz` が作成されます。パッケージ化に Unity Editor は不要です。',
    'Unreal Engine': 'Unreal Engine',
    'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.':
        '[Unreal Engine 拡張機能](/extensions/unreal/)は `zip` を使い、プラグインのソースとビルド済みの Win64 DLL を `Counter-Win64.zip` にまとめます。ビルドルールの `RuntimeDependencies` に DLL を宣言してください。パッケージ化の際に UnrealBuildTool は実行されません。',
    'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.':
        '`Counter.uplugin` で `FileVersion` を `3` に、`SupportedTargetPlatforms` を `["Win64"]` に設定します。`Counter` という名前の `Runtime` モジュールを 1 つだけ宣言し、`PlatformAllowList` を `["Win64"]` に設定してください。',
    Defold: 'Defold',
    'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.':
        'Apple シリコン搭載の Mac では、[Defold 拡張機能](/extensions/defold/)が Extender を呼び出さずに `arm64-osx` 向けの `libcounter.a` をビルドします。`ext.manifest` の名前を C++ ブリッジの `DM_DECLARE_EXTENSION` で宣言した名前に合わせてください。',
    'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.':
        '`cpp` に C++ ソース、`rust` に単体の Rust ソースのいずれか、または両方を指定します。`library` のデフォルトは `name` の値です。ゲームには `dist/cpp/counter/` と `dist/rust/counter/` のどちらか一方だけをコピーしてください。',
    'Cocos Creator': 'Cocos Creator',
    'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.':
        'macOS では、[Cocos Creator 拡張機能](/extensions/cocos/)が `files` の各コピー先を `root` 以下のソースファイルに対応付けます。TypeScript、CMake、ネイティブコードのソースをコンパイルせずに `Counter-Creator-3.8.7.zip` にまとめます。',
    'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.':
        '空のソースファイルは使えません。サイズの上限は 1 ファイルあたり 1 MiB、合計 32 MiB です。先に macOS プロジェクトをエクスポートして `native/engine/mac/CMakeLists.txt` を生成してください。',
    'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.':
        '`zip` と `unzip` をインストールしてください。Creator 3.8.7 からエクスポートしたプロジェクトに信頼できるアーカイブを追加するには、名前付きエクスポート `install(project, archive, { name: "Counter", files: Object.keys(files) })` を呼び出します。ローカルの変更は保持されます。',
    'Steam Deck': 'Steam Deck',
    'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.':
        '[Steam Deck 拡張機能](/extensions/steam-deck/)は macOS または Linux で `tar` を使い、`export/` ディレクトリ全体をパッケージ化します。静的にリンクした実行ファイルか、glibc にリンクした Linux x64 用の実行ファイルを指定してください。シンボリックリンクは除外し、`launch.sh` はランチャー用に空けておいてください。',
    'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.':
        '例の ID は自分のものに置き換えてください。`.steam.tar.gz` アーカイブには SteamPipe のローカルプレビューが含まれます。ビルド時にログインやファイルのアップロードは行われません。Linux x64 アプリで実行ファイルをすでに宣言している場合は、現在の `output` と `steamDeck({ appId, depotId })` を残して `deckGame()` を省きます。',
    'Type declarations': '型宣言',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        '生成する宣言のスタイルに `sync` か `promise` を使います。`linkFlags` に `-sJSPI` があると、自動的に `promise` になります。',
    'License metadata': 'ライセンスのメタデータ',
    'Tag identifying the source revision in the license information.': 'ライセンス情報でソースのリビジョンを示すタグ。',
    'Runtime settings': 'ランタイムの設定',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        '1 つのビルドで複数のプラットフォームを同時に対象にできます。絞り込むには[コマンドラインで出力を選択](/reference/cli/build/)します。ワーカーとファイルは、モジュールを初期化するときに設定します。',
    none: 'なし',
    App: 'アプリ',
    Export: 'エクスポート',
};
