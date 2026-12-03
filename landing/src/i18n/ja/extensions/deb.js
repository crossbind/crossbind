// The deb extension's page, its README (extensions/deb/README.md), in Japanese, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.': '依存関係で WebKitGTK も入る、Linux 向けの Debian パッケージ。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Linux のビルドは、アプリのフォルダーの横に、アプリの名前を付けた `.deb` を書き出します。その依存関係によって、アプリの動作に必要な WebKitGTK と GTK、そして拡張機能が挙げるものがインストールされます。',
    Platforms: 'プラットフォーム',
    'Linux, x64 and arm64.': 'Linux（x64 と arm64）。',
    'Replace or leave out': '置き換えと除外',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "インストーラーを持つ `deb` という名前の拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['deb'] }` で除外できます。インストーラーが提供するものは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) にあります。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "すべてのインストーラーは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) にあります。ビルドで実行するインストーラーは、`app.installers` に `['dmg']` のように指定します。",
};
