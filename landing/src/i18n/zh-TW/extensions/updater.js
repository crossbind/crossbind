// The updater extension's page, its README (extensions/updater/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.": '桌面應用程式自己的更新，每個更新都會用它的 Ed25519 簽章驗證。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` 會下載 `updater.check` 找到的版本，在簽章驗證通過後安裝它，然後結束應用程式並開啟新版本。',
    Options: '選項',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater` 會開啟它：`{ url, publicKey }`，也就是列出更新之資訊清單的位址，以及用來驗證它的 Ed25519 公鑰。`npx crossbind app key updater` 會產生金鑰對；`CROSSBIND_UPDATER_PRIVATE_KEY` 中有私鑰的建置，會在應用程式旁寫出各平台的更新及其經過簽署的資訊清單。',
    Platforms: '平台',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS、Linux 和 Windows。Linux 應用程式透過 `tar-gz` 產生的檔案自我更新，Windows 應用程式則透過 `nsis` 產生的檔案自我更新。iOS 或 Android 應用程式透過它的商店更新，從 MSIX 套件安裝的 Windows 應用程式則透過 Windows 更新：在這些情況下，`updater.check()` 會被拒絕。',
    'Replace or leave out': '取代或移除',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `updater` 角色。帶有 `replaces: 'updater'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['updater'] }` 則會移除它。它的更新也會一併移除。在設定了 `app.updater` 時移除它，會讓建置停止。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) 說明了資訊清單，以及要把它放在哪裡。',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        '它在 `native/monocypher/` 中附有 Monocypher 4.0.3（BSD-2-Clause 或 CC0-1.0），用它的 Ed25519 和 SHA-512 驗證更新；來源出處記載在其 README 中。',
};
