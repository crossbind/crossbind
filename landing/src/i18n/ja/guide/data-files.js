// The guide's "Data files" page (src/guide/pages/data-files.js) in Japanese, keyed by its English.
export default {
    'Data files': 'データファイル',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'ネイティブライブラリが必要とするデータファイルを同梱し、すべてのプラットフォームでライブラリにその場所を伝えます。',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `targetSpecs`, and they are copied to the right place on every platform, with matching environment variables.':
        '多くの C++ ライブラリはデータファイルを必要とします：PROJ は座標系のデータベース、GDAL はフォーマットの表、OpenSSL は CA バンドルを。`targetSpecs` で一度宣言すれば、すべてのプラットフォームで正しい場所にコピーされ、対応する環境変数も設定されます。',
    'The shape': '書き方',
    'In a `targetSpecs` entry ([how entries match](/reference/config/crossbind-config/#target-specs)), `specs.data` copies files and `specs.env` sets environment variables in the running module:':
        '`targetSpecs` のエントリ（[エントリの一致の仕組み](/reference/config/crossbind-config/#target-specs)）では、`specs.data` がファイルをコピーし、`specs.env` が実行中のモジュールに環境変数を設定します：',
    'How data paths resolve': 'データのパスの解決',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        '`data` では、**キー**はビルド内でのファイルの場所（`share/proj`）で、**値**はターゲットのプラットフォームでファイルが置かれる場所です。',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        '`/` で始まる値は、ブラウザーのエントリの `/usr/share/proj` のように、モジュールの仮想ファイルシステムでの絶対パスです。',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        '先頭にスラッシュのない値は、プラットフォームのデータフォルダーからの相対パスです。`_CROSSBIND_DATA_PATH_` はそのフォルダーに展開されます。',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'そのため、ブラウザーのエントリは異なります：ブラウザーではすべてが仮想ファイルシステムにありますが、Node.js とモバイルアプリにはディスク上に実際のデータフォルダーがあります。',
    'Environment variables': '環境変数',
    '`specs.env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder. A value can also be a function of `(state, target)` that returns a string, for a path known only at build time.':
        '`specs.env` の値は、`_CROSSBIND_DATA_PATH_` をデータフォルダーに置き換えて、実行中のモジュールに渡されます。ビルド時にしか分からないパスには、文字列を返す `(state, target)` の関数を値にすることもできます。',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        'ビルド時には分からない値のために、`initNative()` も `env` を受け取ります（[Runtime API](/reference/js/init-native/#logging)）。',
    'Assets that come with a package': 'パッケージに付属するデータファイル',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `targetSpecs` only for data of your own, or to change where a dependency's data goes.":
        'ビルド済みパッケージは自身のデータを宣言するので、`@crossbind/extension-proj` をインストールすると、座標系のデータベースとその `PROJ_LIB` の設定も入ります。`targetSpecs` を書くのは、独自のデータの場合か、依存関係のデータの置き場所を変える場合だけです。',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        '独自の WASI コマンドには、隣に `data/` フォルダーができます：`wasmtime run` に `--dir` と `--env` を自分で渡してください（[実行可能ファイル](/guide/executables/#wasi)）。ビルド済みのコマンドラインツールは、両方を自動で設定します。',
    'What else targetSpecs carries': 'targetSpecs が持つそのほかの設定',
    'The same entries hold the build settings of each target:': '同じエントリには、各ターゲットのビルド設定も入ります：',
    Key: 'キー',
    Effect: '効果',
    'extra compiler flags for the sources crossbind compiles itself': 'crossbind 自身がコンパイルするソースのための追加のコンパイラーフラグ',
    'extra flags for the emscripten link (wasm only)': 'emscripten のリンクのための追加のフラグ（wasm のみ）',
    'extra flags for the wasi command link': 'wasi のコマンドのリンクのための追加のフラグ',
    'environment variables for the build and the running module': 'ビルドと実行中のモジュールのための環境変数',
    'data files to ship, as described above': '上記のとおり、同梱するデータファイル',
    'drop a specific `.a` from the link line': 'リンクのコマンドラインから特定の `.a` を除外する',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        '詳しくは[設定](/reference/config/crossbind-config/#target-specs)を参照してください。',
};
