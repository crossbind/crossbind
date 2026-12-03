// The github extension's page, its README (extensions/github/README.md), in Japanese, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'デスクトップアプリのインストーラーとアップデートを GitHub Release に配置します。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'アップロードはデスクトップアプリをビルドし、そのインストーラーと、`app.updater` がある場合はアップデートとそのマニフェストを、`package.json` のバージョンの GitHub Release の下書きに置きます。リリースは、ビルドを行わずに下書きを公開します。',
    Platforms: 'プラットフォーム',
    'macOS, Linux and Windows apps.': 'macOS、Linux、Windows のアプリ。',
    'Replace or leave out': '置き換えと除外',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "パブリッシャーを持つ `github` という名前の拡張機能がこれを置き換え、`crossbind.config.js` の `app: { without: ['github'] }` で除外できます。パブリッシャーが提供するものは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) にあります。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '必要なトークンと、`app.updater.url` が指すアドレスは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) にあります。',
};
