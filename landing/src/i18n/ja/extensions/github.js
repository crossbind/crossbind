// The github extension's page, its README (extensions/github/README.md), in Japanese, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'デスクトップアプリのインストーラーとアップデートを GitHub Release に配置します。',
    npm: 'npm',
    Source: 'ソース',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'これはアプリのパッケージマネージャーでインストールし、アプリの `crossbind.config.js` に登録します：',
    Use: '使い方',
    "An upload builds the desktop app and puts its installers, and with `updater()` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'アップロードはデスクトップアプリをビルドし、そのインストーラーと、`updater()` がある場合はアップデートとそのマニフェストを、`package.json` のバージョンの GitHub Release の下書きに置きます。リリースは、ビルドを行わずに下書きを公開します。',
    Platforms: 'プラットフォーム',
    'macOS, Linux and Windows apps.': 'macOS、Linux、Windows のアプリ。',
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address updater's `url` points at.":
        '必要なトークンと、アップデーターの `url` が指すアドレスは [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) にあります。',
};
