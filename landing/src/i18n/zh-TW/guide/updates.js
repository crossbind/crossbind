// The guide's "Updates" page (src/guide/pages/updates.js) in Chinese (Taiwan), keyed by its English.
export default {
    Updates: '更新',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        '用只由你的金鑰簽署的更新，來更新整個桌面應用程式，或更新從商店安裝的應用程式的頁面。',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        '桌面應用程式可以從 `updater({ url })` 中的位址自行更新，更新由只有你持有的金鑰簽署。建置會在應用程式旁寫出每個更新，由你的頁面決定何時安裝。從商店安裝的應用程式透過商店更新，但在兩次更新之間也可以從你的伺服器[取得新頁面](/guide/updates/#page-updates)。',
    'The key': '金鑰',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` 會安裝更新程式並把它列出，`crossbind key create updater` 會產生金鑰組。公開金鑰寫在它的呼叫中，放在更新資訊清單的位址旁邊：',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        '私鑰放在建置應用程式之環境的 `CROSSBIND_UPDATER_PRIVATE_KEY` 中，不要放在其他任何地方：任何持有它的人都能簽署應用程式會安裝的更新。',
    'What the build writes': '建置會寫出什麼',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        '有私鑰時，`crossbind build` 會在每個桌面應用程式旁寫出以 Ed25519 簽署的更新：',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`release/<name>-<platform>-<arch>.update.json`，也就是資訊清單：包含 `package.json` 中的版本、更新檔案及其簽章。',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        '更新檔案：在 macOS 上是 `release/<name>-darwin-<arch>.app.zip`，也就是已簽署並公證的應用程式；在 Linux 上是 `tar-gz` 安裝程式產生的 `.tar.gz`；在 Windows 上是 `nsis` 安裝程式產生的安裝檔。不要在 `without` 中列出這些封裝器。',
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
    'Updating the page of a store app': '更新商店應用程式的頁面',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        '從 App Store、Google Play 或其他商店安裝的應用程式，不需要在商店推出新版本，就能從你的伺服器取得新頁面：它的 HTML、CSS、JavaScript 以及一併附上的檔案。它的 C++、擴充功能及其選項保持商店安裝時的樣子。請在把應用程式送到商店之前，在呼叫中加上 `pageUrl`，因為沒有它的應用程式從不檢查更新：',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        '在商店之外沒有桌面版本的應用程式不需要 `url`。在頁面中，等頁面繪製完成且對 C++ 的呼叫有回應後，呼叫 `updater.ready()`，然後檢查更新：',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` 會保留更新。如果更新的頁面在使用者面前顯示 10 秒內，或在三次啟動中都沒有呼叫它，應用程式就會回到先前的頁面，並且不再安裝該版本。',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` 會從應用程式下次啟動起顯示新頁面。不設定時，所有視窗會立即顯示新頁面，因此請先儲存你需要的內容。',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        '要送出更新，請提高 `package.json` 中的版本號，在設定好私密金鑰的情況下為每個平台建置頁面，然後把 `release/updates/` 中的內容上傳到 `pageUrl` 指向的位置，最後上傳 `.page-update` 檔案：',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "如果 `pageUrl` 顯示的是 Cloudflare R2 的儲存貯體，上傳可以交給 `crossbind updater upload`。在 `updater()` 中以 `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'` 的形式寫明儲存貯體，並用 `crossbind config set UPDATER_ACCESS_KEY_ID` 和 `crossbind config set UPDATER_SECRET_ACCESS_KEY` 保存它的存取金鑰。",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        '對送到商店的每個版本也這麼做，讓它的位址從第一天起就有回應。在 C++、某個擴充功能或 crossbind 變更後，已推出的應用程式不會接受該更新，指令也會指出這一點：請透過商店送出這類變更。',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        '請將它用於修正、文案和小幅變更。Apple 的 App Review Guideline 2.5.2 不允許應用程式下載會增加或改變其功能的程式碼，因此新功能要透過商店推出。[頁面更新](/reference/app/updates/#page-updates)列出了檔案、限制以及更新適用於哪些應用程式。',
    'What the build checks': '建置會檢查什麼',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '除非符合以下條件，否則 `crossbind build` 會在編譯前停止：`url` 使用 https（在 localhost 上可以是 http）並指向一個資訊清單、公鑰有效、`package.json` 中的版本符合 semver，而且私鑰和公鑰是同一組。',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        '[updater](/extensions/updater/) 擴充功能會完成這一切；只有設定列出了它的應用程式才會有它。完整參考：[更新](/reference/app/updates/)。',
};
