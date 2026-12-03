// The zip extension's page, its README (extensions/zip/README.md), in Japanese, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.': 'セットアッププログラムを使わない人のための、Windows の zip。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Windows のビルドは、署名済みのアプリの `.zip` をアプリのフォルダーの横に書き出します。システムには何も登録しません。',
    Platforms: 'プラットフォーム',
    'Windows, x64 and arm64.': 'Windows（x64 と arm64）。',
    'Replace or leave out': '置き換えと除外',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "インストーラーを持つ `zip` という名前の拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['zip'] }` で除外できます。インストーラーが提供するものは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) にあります。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "すべてのインストーラーは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) にあります。ビルドで実行するインストーラーは、`app.installers` に `['dmg']` のように指定します。",
};
