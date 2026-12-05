// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.': 'Linux 封存檔，Linux 應用程式透過它自我更新。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Linux 建置會在應用程式資料夾旁寫出一個以應用程式命名的 `.tar.gz`：裡面是應用程式本身，可以解壓縮到使用者有寫入權限的任何位置，不會在系統中登錄任何東西。設定了 `app.updater` 的 Linux 應用程式會透過它自我更新。',
    Platforms: '平台',
    'Linux, x64 and arm64.': 'Linux（x64 和 arm64）。',
    'Replace or leave out': '取代或移除',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名為 `tar-gz` 且帶有安裝程式的擴充功能會取代它，`crossbind.config.js` 中的 `app: { without: ['tar-gz'] }` 則會移除它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 說明了這類擴充功能要提供什麼。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安裝程式，`app.installers` 則指定建置要執行哪些，例如 `['dmg']`。",
};
