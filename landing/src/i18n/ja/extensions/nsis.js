// The nsis extension's page, its README (extensions/nsis/README.md), in Japanese, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Windows アプリが自身のアップデートに使う、Windows のセットアッププログラム。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'Windows のビルドは、アプリのフォルダーの横に、アプリの名前を付けた `-setup.exe` を書き出します。これは、スタートメニューのショートカット、URL スキームとファイルの種類、アンインストーラーとともに、現在のユーザー向けにアプリをインストールします。「設定」には、`package.json` の `author` を発行元としてアプリが表示されます。環境に署名鍵があれば、セットアッププログラムとそのアンインストーラーに署名します。`app.updater` を持つ Windows アプリは、これを使って自身をアップデートします。',
    Platforms: 'プラットフォーム',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'セットアッププログラムには NSIS 3.11 のスタブとプラグインが含まれるため、そのライセンス（zlib、System プラグインは MIT）を `third_party/nsis/` に同梱しています。出所はその README にあります。',
    'Replace or leave out': '置き換えと除外',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "インストーラーを持つ `nsis` という名前の拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['nsis'] }` で除外できます。インストーラーが提供するものは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) にあります。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "すべてのインストーラーは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) にあります。ビルドで実行するインストーラーは、`app.installers` に `['dmg']` のように指定します。",
};
