// The github extension's page, its README (extensions/github/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.": '把桌面應用程式的安裝程式和更新放到 GitHub release 上。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        '上傳會建置桌面應用程式，並把它的安裝程式（設定了 `app.updater` 時，還有它的更新和更新的資訊清單）放到 `package.json` 所指定版本的 GitHub release 草稿上。發布則會在不需要建置的情況下，把草稿正式推出。',
    Platforms: '平台',
    'macOS, Linux and Windows apps.': 'macOS、Linux 和 Windows 應用程式。',
    'Replace or leave out': '取代或移除',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "名為 `github` 且帶有發布器的擴充功能會取代它，`crossbind.config.js` 中的 `app: { without: ['github'] }` 則會移除它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) 說明了這類擴充功能要提供什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) 說明了它需要的權杖，以及 `app.updater.url` 指向的位址。',
};
