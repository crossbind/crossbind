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
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        '出力の拡張機能は、何を作るかを宣言します。アプリの ID と表示オプションは [app()](/reference/app/window/) で設定します。ライブラリのアーカイブとレシピの詳細は [library](/reference/extension-api/libraries/) で設定します。',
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
