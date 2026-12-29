// The updater extension's page, its README (extensions/updater/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        '應用程式自己的更新，可更新整個應用程式或僅更新其頁面，每個更新都會用它的 Ed25519 簽章驗證。',
    npm: 'npm',
    Source: '來源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        '這會用應用程式的套件管理工具安裝它，並把它連同列出更新的資訊清單位址和用來驗證更新的 Ed25519 公開金鑰一起列在應用程式的 `crossbind.config.js` 中：',
    Use: '用法',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` 會下載 `updater.check` 找到的版本，在簽章驗證通過後安裝它，然後結束應用程式並開啟新版本。',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        '在 `publicKey` 旁設定 `pageUrl` 後，從商店安裝的應用程式不需要商店中的新版本就能取得新頁面。`npx crossbind updater build` 製作該更新，`npx crossbind updater upload` 把它上傳到 `uploadTo` 指定的 Cloudflare R2 儲存貯體，頁面用 `updater.ready()` 保留它。步驟請見[指南](/guide/updates/#page-updates)。',
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind key create updater` 會產生金鑰組；在 `CROSSBIND_UPDATER_PRIVATE_KEY` 中提供私密金鑰進行建置時，會在應用程式旁寫出各平台的更新及其已簽署的資訊清單。',
    Platforms: '平台',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS、Linux 和 Windows。Linux 應用程式透過 `tar-gz` 產生的檔案自我更新，Windows 應用程式則透過 `nsis` 產生的檔案自我更新。iOS 或 Android 應用程式透過它的商店更新，從 MSIX 套件安裝的 Windows 應用程式則透過 Windows 更新：在這些情況下，`updater.check()` 會被拒絕，除非應用程式接受其頁面的更新。',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        'Mac App Store、Microsoft Store 和 Snap Store 自行更新其應用程式：在送給它們的建置中，更新程式只接受頁面更新。GitHub Releases 會讀取它的 url，在應用程式無法從最新的 Release 更新時發出警告。',
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        '[參考文件](/reference/app/updates/)說明了資訊清單，以及要把它放在哪裡。',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        '它在 `native/monocypher/` 中附有 Monocypher 4.0.3（BSD-2-Clause 或 CC0-1.0），用它的 Ed25519 和 SHA-512 驗證更新；來源出處記載在其 README 中。',
};
