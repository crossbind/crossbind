// The microsoft-store extension's page, its README (extensions/microsoft-store/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'microsoft-store': 'microsoft-store',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API, and submits them for certification.":
        '透過 Partner Center 的送審 API，把 Windows 應用程式的 MSIX 套件和商店資訊頁送到 Microsoft Store，並送交認證。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    '`crossbind app store` lists what only Partner Center does: reserving the app\'s name as an "MSIX or PWA app", whose identity goes in `app.windows.msix`; the Entra ID application its API takes, whose tenant the account\'s owner associates first; and what the app\'s first submission still wants there, its age ratings first. An upload builds the MSIX packages, x64 and arm64, and leaves them with the listing in `store/microsoft-store` in a submission of the app, not submitted yet; the app\'s first goes up the same way and is finished in Partner Center. A release puts the listing into that submission again and commits it for certification, with no build, and `--rollout` gives the packages to a share of the app\'s users first. `crossbind app store microsoft-store --send` sends the listing alone, with no build, in a submission of the packages Partner Center has, and stops at one an upload left, naming the release.':
        '`crossbind app store` 會列出只能在 Partner Center 完成的事項：以「MSIX or PWA app」保留應用程式名稱，它的身分要寫入 `app.windows.msix`；它的 API 需要的 Entra ID 應用程式，帳號擁有者要先關聯它的租用戶；以及應用程式的第一份送審內容在那裡仍需要的項目，首先是年齡分級。上傳會建置 x64 和 arm64 的 MSIX 套件，並把它們連同 `store/microsoft-store` 中的商店資訊頁放進應用程式的一份送審內容，但還不送出；應用程式的第一份送審內容也以同樣的方式上傳，再到 Partner Center 中完成。發布會在不需要建置的情況下，把商店資訊頁再次放進這份送審內容並送交認證，`--rollout` 則會先把套件提供給一部分使用者。`crossbind app store microsoft-store --send` 會在不需要建置的情況下，單獨送出商店資訊頁，放進一份使用 Partner Center 現有套件的送審內容中；如果某次上傳留下了尚未送出的送審內容，它會停止並提示改用發布指令。',
    Platforms: '平台',
    'A Windows app.': 'Windows 應用程式。',
    'Replace or leave out': '取代或移除',
    "An extension named `microsoft-store` with a publisher takes its place, and `app: { without: ['microsoft-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "名為 `microsoft-store` 且帶有發布器的擴充功能會取代它，`crossbind.config.js` 中的 `app: { without: ['microsoft-store'] }` 則會移除它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) 說明了這類擴充功能要提供什麼。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) has what it needs, the listing's files and how an upload asks for what is missing.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#microsoft-store) 說明了它需要什麼、商店資訊頁的檔案，以及上傳如何詢問缺少的項目。',
};
