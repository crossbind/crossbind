// The nsis extension's page, its README (extensions/nsis/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.': 'Windows 安裝程式，Windows 應用程式也透過它自我更新。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'Windows 建置會在應用程式資料夾旁寫出一個以應用程式命名的 `-setup.exe`。它會為目前的使用者安裝應用程式，並加入「開始」功能表捷徑、應用程式的 URL scheme 和檔案類型，以及解除安裝程式；「設定」會列出這個應用程式，並以 `package.json` 的 `author` 作為發行者。環境中有簽署金鑰時，安裝程式和解除安裝程式都會經過簽署。設定了 `app.updater` 的 Windows 應用程式會透過它自我更新。',
    Platforms: '平台',
    'Windows.': 'Windows。',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        '它在 `third_party/nsis/` 中附有 NSIS 3.11 的授權條款（zlib，System 外掛則為 MIT），因為安裝程式內含 NSIS 的 stub 和外掛；來源出處記載在其 README 中。',
    'Replace or leave out': '取代或移除',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名為 `nsis` 且帶有安裝程式的擴充功能會取代它，`crossbind.config.js` 中的 `app: { without: ['nsis'] }` 則會移除它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 說明了這類擴充功能要提供什麼。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安裝程式，`app.installers` 則指定建置要執行哪些，例如 `['dmg']`。",
};
