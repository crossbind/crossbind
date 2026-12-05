// The dmg extension's page, its README (extensions/dmg/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'macOS 磁碟映像，也是 Apple 公證的對象。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'macOS 建置會在應用程式旁寫出一個以應用程式命名的 `.dmg`：一個視窗，裡面有應用程式和指向「應用程式」資料夾的連結，使用者把應用程式拖進去即可。有 Developer ID 和 App Store Connect 金鑰時，Apple 公證的就是這個磁碟映像。',
    Platforms: '平台',
    'macOS.': 'macOS。',
    'Replace or leave out': '取代或移除',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名為 `dmg` 且帶有安裝程式的擴充功能會取代它，`crossbind.config.js` 中的 `app: { without: ['dmg'] }` 則會移除它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 說明了這類擴充功能要提供什麼。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安裝程式，`app.installers` 則指定建置要執行哪些，例如 `['dmg']`。",
};
