// The reference's "crossbind add" page (src/reference/pages/cli/add.js) in Japanese, keyed by its English.
export default {
    'crossbind add': 'crossbind add',
    add: 'add',
    'Installs an extension and lists it in crossbind.config.js.': '拡張機能をインストールし、crossbind.config.js に登録します。',
    "`crossbind add` installs an extension's package and lists it in `crossbind.config.js`.":
        '`crossbind add` は拡張機能のパッケージをインストールし、`crossbind.config.js` に登録します。',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        '拡張機能のパッケージ（名前、`name@version`、またはパス）をプロジェクトのパッケージマネージャーでインストールし、`crossbind.config.js` の `extensions` に追加します。ライブラリは、プロジェクトがビルドするプラットフォーム、または `-p` で指定したプラットフォーム向けのパッケージとともに入ります。同じパッケージで再実行しても何も変わりません。Windows では、名前やパスにスペース、引用符、その他シェルが解釈する文字を含められません。',
    "The platforms to install a library's packages for, as `-p wasm,macos`.":
        'ライブラリのパッケージをインストールする対象のプラットフォーム。`-p wasm,macos` など。',
    'the platforms in `crossbind.config.js`. If you omit `platforms`, pass `-p` to `crossbind add`.':
        '`crossbind.config.js` のプラットフォーム。`platforms` を省略した場合は、`crossbind add` に `-p` を渡します。',
};
