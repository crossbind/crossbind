// The deb extension's page, its README (extensions/deb/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.': 'Linux 的 Debian 套件，它的依賴套件會帶入 WebKitGTK。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Linux 建置會在應用程式資料夾旁寫出一個以應用程式命名的 `.deb`。它的依賴套件會帶入應用程式執行所需的 WebKitGTK 和 GTK，以及應用程式的擴充功能所列出的任何套件。',
    Platforms: '平台',
    'Linux, x64 and arm64.': 'Linux（x64 和 arm64）。',
    'Replace or leave out': '取代或移除',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名為 `deb` 且帶有安裝程式的擴充功能會取代它，`crossbind.config.js` 中的 `app: { without: ['deb'] }` 則會移除它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 說明了這類擴充功能要提供什麼。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安裝程式，`app.installers` 則指定建置要執行哪些，例如 `['dmg']`。",
};
