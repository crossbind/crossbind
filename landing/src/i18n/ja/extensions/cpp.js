// The cpp extension's page, its README (extensions/cpp/README.md), in Japanese, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'crossbind が SWIG で JavaScript に公開する C・C++ ヘッダーファイルと、ライブラリが自分のヘッダーファイルに与える設定。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'これでプロジェクトのパッケージマネージャーでインストールされ、`crossbind.config.js` に登録されます。そこでプロジェクトのヘッダーファイルの場所と公開するものを受け取ります：',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'ヘッダーファイルを同梱するライブラリは、自身の `crossbind.extension.js` から、SWIG がそれを読むのに必要なものと一緒にこれを持ち込みます。これはそのライブラリのヘッダーファイルにだけ適用されます：ライブラリのヘッダーファイルだけをインポートするプロジェクトは何もインストールしません。',
    Use: '使い方',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'プロジェクト自身のヘッダーファイルはすべての関数とクラスを、ライブラリのヘッダーファイルはアプリがそこからインポートするものを、ヘッダーファイルの横の SWIG モジュール（`.i`）はそこに書かれたものを公開します。[crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) にすべての設定が、[cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) に何が公開されるかがあります。',
    Platforms: 'プラットフォーム',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'crossbind がビルドするすべてのプラットフォーム。Mac では、Android 以外のすべてのブリッジについて `@crossbind/bridge-tools` が SWIG とプリプロセッサーを実行し、残りはツールチェーンイメージが実行します。`crossbind doctor` はブリッジツールが読み込めることを確認します。',
};
