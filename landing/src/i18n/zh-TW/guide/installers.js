// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Installers and signing': '安裝程式與簽署',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        '桌面應用程式建置寫出的磁碟映像、Debian 套件、安裝程式和壓縮檔，以及簽署 macOS 或 Windows 應用程式的金鑰。',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` 會在桌面應用程式旁寫出它的安裝檔：macOS 上是磁碟映像；Linux 上是 Debian 套件、tar.gz，以及視需要產生的 snap；Windows 上是安裝程式、zip，以及視需要產生的 MSIX 套件。環境中的金鑰會簽署 macOS 和 Windows 應用程式；沒有金鑰時應用程式照樣可以建置，建置會提醒你使用者將會看到什麼。',
    'What each platform gets': '各平台會得到什麼',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`：一個磁碟映像，應用程式旁邊放著指向「應用程式」資料夾的連結，讓使用者把應用程式拖曳進去。',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`：一個 Debian 套件，它會把應用程式放在 `/usr/lib/<package>`、把指令放在 `/usr/bin`，並把項目和圖示放進選單。',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`：應用程式的資料夾，可以解壓縮到使用者有寫入權限的任何位置。',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`：用於 Snap Store 的 snap，只有在 `extensions` 列出 [`snap()`](/extensions/snap/) 時才會產生。',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`：一個安裝程式，不需要系統管理員權限，就能為目前使用者把應用程式安裝到 `%LOCALAPPDATA%\\Programs\\<app name>`。',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.": '`release/<name>-win32-<arch>.zip`：已簽署的應用程式資料夾。',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`：一個 MSIX 套件，只在需要時產生。設定 `msix({ name, publisher, publisherDisplayName })` 時，它帶有 [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) 指派給應用程式的身分，而且不會簽署，因為由 Store 負責簽署；在 `extensions` 中列出 `msix()` 時，它用於直接散布，並以應用程式的金鑰簽署。',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Debian 套件**依賴 WebKitGTK 4.1（2.40 或更新版本）、GTK 3，以及它的擴充功能在 `linux.depends` 中列出的套件；`apt install ./<name>-linux-<arch>.deb` 會一併安裝它們。它的名稱是小寫的 `name`，並把底線換成連字號；維護者和描述分別來自 `package.json` 的 `author` 和 `description`。它不會簽署：apt 驗證的是套件庫，而不是個別套件。',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**安裝程式**會把應用程式加入「開始」功能表和「設定」中的應用程式清單，在那裡「解除安裝」會移除應用程式並保留它的資料。如果缺少 WebView2 Runtime，它會下載 Microsoft 的安裝程式，並在驗證 Microsoft 的簽章之後執行它。應用程式執行期間，更新或解除安裝會先要求關閉它。`/S` 可以在不顯示視窗的情況下安裝。',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**tar.gz 和 zip** 既不會註冊應用程式的連結 scheme，也不會加入選單項目。',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        '套件、捷徑和資料夾都以應用程式的名稱命名，因此如果 `name` 無法構成有效的 Debian 名稱，或應用程式名稱含有 `< > : / | ? *` 中的任何字元，或以空格或點號結尾，`crossbind build` 都會在編譯前停止。',
    'Choosing installers': '選擇安裝程式',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        '建置會執行其平台的所有安裝程式，要略過的在 `without` 中列出。',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        '這樣只會散布一個磁碟映像檔和一個 Debian 套件。列出了更新程式時，請為 Linux 保留 `tar-gz`、為 Windows 保留 `nsis`：應用程式的[更新](/guide/updates/)由它們承載。每種安裝程式都是一個[擴充功能](/guide/using-extensions/)，因此你自己的擴充功能可以加入 AppImage 這類格式。',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        '安裝檔和 MSIX 套件都需要應用程式的 id，即上例中由 `app({ id })` 設定的值；從範本新建的應用程式已經有 id。沒有 id 時，建置會略過安裝檔並提示這一點；如果 `extensions` 列出了 `msix()`，建置則會停止。',
    'Signing a macOS app': '簽署 macOS 應用程式',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        '沒有金鑰時，建置會以臨時（ad hoc）方式簽署 macOS 應用程式，這樣的應用程式只能在建置它的那台 Mac 上開啟。有 Developer ID 身分時，建置會用它在強化執行階段（hardened runtime）下簽署應用程式。如果還有 App Store Connect API 金鑰，Apple 會對應用程式進行公證，建置會在製作磁碟映像之前裝訂公證票證，這樣應用程式在任何 Mac 上都能開啟，離線時也一樣。磁碟映像本身不會簽署。',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        '鑰匙圈中的程式碼簽署身分，依名稱或雜湊指定，例如 `Developer ID Application: <name> (<team>)`。',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'API 金鑰的 `.p8` 檔案（App Store Connect 只會提供一次），或它的文字內容（也就是 CI secret 中保存的形式）。',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        '金鑰的 ID。只要檔案保留 App Store Connect 給它的名稱 `AuthKey_<key id>.p8`，就不需要設定。',
    "The issuer ID of the key's team.": '金鑰所屬團隊的 issuer ID。',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        '在你自己的 Mac 上，`crossbind config set APPLE_API_KEY <its .p8 file>` 和 `crossbind config set APPLE_API_ISSUER <its issuer ID>` 會把金鑰保存在 `~/.crossbind/config.json` 中，其中只會保存檔案路徑，從不保存金鑰本身的文字；環境中設定的變數優先於這兩項。',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        '只有 API 金鑰不會簽署任何東西，因為它也用於 [App Store](/guide/app-store/) 上傳：沒有身分時，應用程式會以臨時方式簽署。如果鑰匙圈中缺少該身分，或其中有兩個身分同名（例如續約之後），建置會在編譯前停止。',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        '公證需要幾分鐘；建置在兩小時後會放棄等待，遭到拒絕時會停止並顯示 Apple 的日誌。已簽署但未公證的應用程式，在其他 Mac 上需要使用者在「系統設定」中允許後才能開啟。',
    'Signing a Windows app': '簽署 Windows 應用程式',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        '沒有金鑰時，Windows 應用程式及其安裝程式都不會簽署，因此下載後 SmartScreen 會對它們發出警告。環境中有金鑰時，建置會使用 jsign，以 Authenticode 加上時間戳記簽署應用程式、安裝程式及其解除安裝程式。',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        '金鑰可以是 jsign 支援的任何一種：雲端金鑰服務（Azure Artifact Signing，原名 Trusted Signing；Azure Key Vault；AWS 或 Google Cloud KMS；SSL.com eSigner）或 PKCS#12 檔案。金鑰檔案以唯讀方式進入容器，密碼也從不出現在命令列中：',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'jsign 的存放區類型，例如 `TRUSTEDSIGNING`、`AZUREKEYVAULT`、`AWS`、`GOOGLECLOUD`、`ESIGNER` 或 `PKCS12`。',
    "The key store: the service's endpoint or name, or the PKCS#12 file.": '金鑰存放區：服務的端點或名稱，或 PKCS#12 檔案。',
    "The key's name in it.": '金鑰在其中的名稱。',
    "Its password, or the service's access token.": '它的密碼，或服務的存取權杖。',
    "The key's password, where it is not the store's.": '金鑰的密碼（當它和存放區的密碼不同時）。',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        '憑證鏈，以 `.p7b` 檔案的形式提供，用於本身不帶憑證鏈的雲端金鑰。',
    'The timestamp server.': '時間戳記伺服器。',
    'With Azure Artifact Signing, for example:': '以 Azure Artifact Signing 為例：',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        '硬體權杖無法用來簽署：容器存取不到它。SmartScreen 會隨著下載累積信譽而逐漸信任某個憑證，所以新憑證最初的幾次下載仍可能出現警告。',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        '完整參考：[安裝程式與簽署](/reference/app/installers/)。',
};
