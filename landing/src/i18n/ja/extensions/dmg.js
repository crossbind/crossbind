// The dmg extension's page, its README (extensions/dmg/README.md), in Japanese, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'Apple の公証の対象にもなる、macOS のディスクイメージ。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'macOS のビルドは、アプリの横に、アプリの名前を付けた `.dmg` を書き出します。開くと、アプリと Applications へのリンクがあるウィンドウが表示され、ユーザーはアプリをそこへドラッグします。Developer ID と App Store Connect のキーがあれば、Apple が公証するのはこのディスクイメージです。',
    Platforms: 'プラットフォーム',
    'macOS.': 'macOS.',
    'Replace or leave out': '置き換えと除外',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "インストーラーを持つ `dmg` という名前の拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['dmg'] }` で除外できます。インストーラーが提供するものは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) にあります。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "すべてのインストーラーは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) にあります。ビルドで実行するインストーラーは、`app.installers` に `['dmg']` のように指定します。",
};
