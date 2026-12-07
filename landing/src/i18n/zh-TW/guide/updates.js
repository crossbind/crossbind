// The guide's "Updates" page (src/guide/pages/updates.js) in Chinese (Taiwan), keyed by its English.
export default {
    Updates: '更新',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        '能自行更新的桌面應用程式：金鑰組、建置寫出的已簽署更新，以及檢查並安裝更新的頁面程式碼。',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        '桌面應用程式可以從 `updater({ url })` 中的位址自行更新，更新由只有你持有的金鑰簽署。建置會在應用程式旁寫出每個更新，由你的頁面決定何時安裝。iOS 和 Android 應用程式透過各自的商店更新，從 MSIX 套件安裝的 Windows 應用程式則透過 Windows 更新：在這些情況下，`updater.check()` 會拒絕。',
    'The key': '金鑰',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` 會安裝更新程式並把它列出，`crossbind app key updater` 會產生金鑰組。公開金鑰寫在它的呼叫中，放在更新資訊清單的位址旁邊：',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        '私鑰放在建置應用程式之環境的 `CROSSBIND_UPDATER_PRIVATE_KEY` 中，不要放在其他任何地方：任何持有它的人都能簽署應用程式會安裝的更新。',
    'What the build writes': '建置會寫出什麼',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        '有私鑰時，`crossbind app build` 會在每個桌面應用程式旁寫出以 Ed25519 簽署的更新：',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`dist/<name>-<platform>-<arch>.update.json`，也就是資訊清單：包含 `package.json` 中的版本、更新檔案及其簽章。',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        '更新檔案：在 macOS 上是 `dist/<name>-darwin-<arch>.app.zip`，也就是已簽署並公證的應用程式；在 Linux 上是 `tar-gz` 安裝程式產生的 `.tar.gz`；在 Windows 上是 `nsis` 安裝程式產生的安裝程式。所以 `app({ installers })` 中必須保留這兩項。',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        '把兩者都上傳到 `url` 指向的位置，並讓檔案和資訊清單放在一起；`{platform}` 為 `darwin`、`linux` 或 `win32`，`{arch}` 為 `x64` 或 `arm64`。GitHub release 可以直接使用：[GitHub Releases](/guide/github-releases/#updates) 會上傳它們並提供位址。',
    'Checking from the page': '從頁面檢查更新',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        '頁面會檢查更新，並在它決定的時候安裝（例如在使用者同意之後）；應用程式從不自行詢問：',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '當資訊清單中的版本比應用程式的版本新（依 semver 比較）時，`updater.check()` 會解析為 `{ version }`，否則為 `null`。',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` 會下載檔案，而且只有在簽章涵蓋應用程式的 id、平台、架構、版本以及檔案的 SHA-512 時才會安裝。接著應用程式會結束並開啟新版本，所以請先儲存需要的內容；安裝失敗時，Promise 會被拒絕。',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        '同一時間只能執行一次檢查或安裝；在這期間發出的其他呼叫會被拒絕。超過 64 KiB 的資訊清單或超過 2 GiB 的檔案會導致失敗。',
    'In development, `check()` works but `install()` replaces nothing.':
        '在開發環境中，`check()` 可以正常運作，但 `install()` 不會取代任何東西。',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        '應用程式的 C++ 可以透過 `<crossbind/extension.h>` 中的 `invoke("updater.check", …)` 依名稱呼叫相同的功能。',
    'How it installs': '安裝方式',
    "**macOS:** the bundle in the zip takes the app's place, and opens.": '**macOS：**zip 中的 bundle 會取代原本的應用程式並開啟。',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux：**壓縮檔中的資料夾會取代原本的應用程式，並開啟其中的執行檔。',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows：**安裝程式最多會等待 30 秒讓應用程式結束，然後安裝更新並開啟它；如果應用程式沒有結束，它會重新開啟舊版本。',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        '在 macOS 和 Linux 上，替換會一步完成，APFS 和 ext4 等本機檔案系統都支援這種操作；在網路共用資料夾上，更新會失敗，應用程式則保持原樣。應用程式只能在使用者有權修改的位置更新：從磁碟映像或下載資料夾執行的 macOS 應用程式，移到「應用程式」資料夾後才能更新；從 Debian 套件安裝的 Linux 應用程式則透過套件管理器更新。',
    'Who an update comes from': '更新來自誰',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        '為其平台簽署的應用程式只接受來自自身簽署者的更新，所以只靠更新程式金鑰無法安裝其他任何東西：',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS：**zip 中的 bundle 必須符合應用程式自身簽章所聲明的要求；對 Developer ID 來說，這個要求會指明它的識別碼和團隊。',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows：**安裝程式必須帶有 Windows 信任的 Authenticode 簽章，而且其憑證的一般名稱必須和應用程式憑證的相同。一般名稱只是一個名稱：任何受 Windows 信任的憑證授權單位，都可以為它認定的持有者核發該名稱的憑證，而且 Windows 不會為此檢查撤銷狀態。',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        '續約後的憑證會保留團隊和一般名稱，所以用它簽署的更新可以安裝。以臨時方式簽署或完全沒有簽署的應用程式，以及 Linux 應用程式，會接受該金鑰簽署的任何更新。用 Windows 不信任的憑證（例如自我簽署憑證）簽署的 Windows 應用程式不會安裝任何更新，並會說明原因。',
    'What the build checks': '建置會檢查什麼',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '除非符合以下條件，否則 `crossbind app build` 會在編譯前停止：`url` 使用 https（在 localhost 上可以是 http）並指向一個資訊清單、公鑰有效、`package.json` 中的版本符合 semver，而且私鑰和公鑰是同一組。',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        '[updater](/extensions/updater/) 擴充功能會完成這一切；只有設定列出了它的桌面應用程式才會有它。完整參考：[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates)。',
};
