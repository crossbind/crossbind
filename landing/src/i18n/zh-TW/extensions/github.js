// The github extension's page, its README (extensions/github/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.": '把桌面應用程式的安裝程式和更新放到 GitHub release 上。',
    npm: 'npm',
    Source: '來源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        '這會用應用程式的套件管理工具安裝它，並把它列在應用程式的 `crossbind.config.js` 中：',
    Use: '用法',
    "An upload builds the desktop app and puts its installers, and with `updater()` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        '上傳會建置桌面應用程式，並把它的安裝程式（設定了 `updater()` 時，還有它的更新和更新的資訊清單）放到 `package.json` 所指定版本的 GitHub release 草稿上。發布則會在不需要建置的情況下，把草稿正式推出。',
    Platforms: '平台',
    'macOS, Linux and Windows apps.': 'macOS、Linux 和 Windows 應用程式。',
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address updater's `url` points at.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) 說明了它需要的權杖，以及更新程式的 `url` 指向的位址。',
};
