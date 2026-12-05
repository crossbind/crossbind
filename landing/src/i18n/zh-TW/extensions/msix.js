// The msix extension's page, its README (extensions/msix/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Windows 應用程式的 MSIX 套件：用於 Microsoft Store（由它簽署、託管和更新），或自行發送（用應用程式的金鑰簽署）。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        '若要用於 Store，請在 `crossbind.config.js` 的 `app.windows.msix` 中填入身分資訊；以「MSIX or PWA app」保留應用程式名稱後，Partner Center 的「Product identity」頁面會顯示這些資訊：',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        '接著，Windows 建置會在應用程式資料夾旁寫出一個以應用程式和架構命名、未簽署的 `.msix`，由 Partner Center 接收、Store 簽署。',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        '若要改為自行發送套件，請在 `app.installers` 中加入 `msix`，並且不設定 `app.windows.msix`：套件會以應用程式的 id 作為名稱，並從應用程式簽署金鑰（`CROSSBIND_WINDOWS_SIGNING_*`）的憑證取得發行者，同一把金鑰也會簽署它。Windows 會在信任該憑證的電腦上安裝它。',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        '版本取自 `package.json`，例如 `1.2.3.0`。像 `1.2.3-beta.1` 這樣的發行前版本會讓建置停止，因為 Store 無法把它和正式版本區分開來。',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        '標誌來自 `app.icon`，URL scheme 和檔案類型則來自 `app.urlSchemes` 和 `app.fileTypes`。應用程式也可以用它的執行檔名稱作為別名開啟。',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        '從套件安裝的應用程式不會自我更新：`updater.check()` 在那裡會被拒絕，更新由 Store 或較新的套件負責。',
    Platforms: '平台',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 及以上版本，x64 和 arm64。',
    'Replace or leave out': '取代或移除',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名為 `msix` 且帶有安裝程式的擴充功能會取代它，`crossbind.config.js` 中的 `app: { without: ['msix'] }` 則會移除它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 說明了這類擴充功能要提供什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安裝程式。',
};
