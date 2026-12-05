// The zip extension's page, its README (extensions/zip/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.': 'Windows zip 檔，給不想用安裝程式的人。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Windows 建置會在應用程式資料夾旁寫出一個內含已簽署應用程式的 `.zip`。它不會在系統中登錄任何東西。',
    Platforms: '平台',
    'Windows, x64 and arm64.': 'Windows（x64 和 arm64）。',
    'Replace or leave out': '取代或移除',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名為 `zip` 且帶有安裝程式的擴充功能會取代它，`crossbind.config.js` 中的 `app: { without: ['zip'] }` 則會移除它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 說明了這類擴充功能要提供什麼。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安裝程式，`app.installers` 則指定建置要執行哪些，例如 `['dmg']`。",
};
