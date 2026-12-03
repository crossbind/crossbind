// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Japanese, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.': 'Linux アプリが自身のアップデートに使う、Linux のアーカイブ。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Linux のビルドは、アプリのフォルダーの横に、アプリの名前を付けた `.tar.gz` を書き出します。中身はアプリそのもので、ユーザーが書き込める場所ならどこにでも展開でき、システムには何も登録しません。`app.updater` を持つ Linux アプリは、これを使って自身をアップデートします。',
    Platforms: 'プラットフォーム',
    'Linux, x64 and arm64.': 'Linux（x64 と arm64）。',
    'Replace or leave out': '置き換えと除外',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "インストーラーを持つ `tar-gz` という名前の拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['tar-gz'] }` で除外できます。インストーラーが提供するものは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) にあります。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "すべてのインストーラーは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) にあります。ビルドで実行するインストーラーは、`app.installers` に `['dmg']` のように指定します。",
};
