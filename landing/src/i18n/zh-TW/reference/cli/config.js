// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.': '檢視這個專案中的擴充功能所宣告的本機設定。',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        '檢視這個專案中的擴充功能所宣告的本機設定。在專案之外，只有內建設定可用。',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        '一般的值用 `crossbind config set NAME value` 設定。對於機密資訊，省略值並在提示時輸入。該指令會顯示機密資訊的儲存位置，而且不會在清單中顯示它的值。檔案類設定接受路徑。',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        '設定名為 `CROSSBIND_` 加上設定名稱的環境變數，即可只在這次執行中覆寫該設定。例如，`CROSSBIND_RUNNER=cloud crossbind build` 會使用雲端執行器。一般設定儲存在 `~/.crossbind/config.json` 中，機密資訊使用系統鑰匙圈。',
    'Settings in an app with the store extensions': '帶有商店擴充功能的應用程式中的設定',
    'Where commands run (crossbind).': '指令在哪裡執行（crossbind）。',
    'The origin of the cloud service (cloud).': '雲端服務的來源（cloud）。',
    'The cloud token for a CI build (cloud).': 'CI 建置使用的雲端權杖（cloud）。',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'App Store Connect API 金鑰，一個 .p8 檔案（macos、app-store）。',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        '它的 ID，用於檔名不是 AuthKey_<key id>.p8 的情況（macos、app-store）。',
    "Its issuer's ID (macos, app-store).": '它的發行者 ID（macos、app-store）。',
    'The Apple team that signs an app whose config names none (macos).': '為設定中未指定團隊的應用程式簽署的 Apple 團隊（macos）。',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        '在 App Store 之外為 macOS 應用程式簽署所用的 Developer ID（macos）。',
    'The addresses of your build servers, separated by commas (remote).': '你的建置伺服器的位址，以逗號分隔（remote）。',
    'One token per address, in the same order (remote).': '每個位址一個權杖，順序相同（remote）。',
    'The local WASI SDK folder (wasi).': '本機 WASI SDK 資料夾（wasi）。',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        '為 Windows 應用程式簽署的金鑰類型，依 jsign 的命名（windows、msix、nsis）。',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).": '它的檔案，或它在雲端金鑰服務中的名稱（windows、msix、nsis）。',
    "The key's name in it (windows, msix, nsis).": '金鑰在其中的名稱（windows、msix、nsis）。',
    'Its password (windows, msix, nsis).': '它的密碼（windows、msix、nsis）。',
    "The key's own password (windows, msix, nsis).": '金鑰本身的密碼（windows、msix、nsis）。',
    'Its certificates, where the key comes without them (windows, msix, nsis).': '它的憑證，用於金鑰不帶憑證的情況（windows、msix、nsis）。',
    'The server that says when a program was signed (windows, msix, nsis).': '證明程式簽署時間的伺服器（windows、msix、nsis）。',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        '發布所在的儲存庫，寫作 owner/name，用於它不是 package.json 中的儲存庫的情況（github）。',
    "What writes to the repository's contents (github).": '用於寫入儲存庫內容的權杖（github）。',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        '負責上傳的服務帳戶，以其電子郵件地址表示，由你自己的 gcloud 登入取得它的權杖（google-play）。',
    'Its JSON key, where no gcloud is signed in (google-play).': '它的 JSON 金鑰，用於沒有登入 gcloud 的情況（google-play）。',
    'An access token of it, as a CI makes one (google-play).': '它的存取權杖，例如 CI 產生的權杖（google-play）。',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        '你的 Google 帳戶登入資訊，在終端機中上傳時產生（google-play）。',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'Partner Center 已知的 Entra ID 應用程式所屬的租用戶（microsoft-store）。',
    'Its client id (microsoft-store).': '它的用戶端 ID（microsoft-store）。',
    'Its key (microsoft-store).': '它的金鑰（microsoft-store）。',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        '註冊 snap 的 Ubuntu One 帳戶的登入資訊，由終端機中的上傳建立（snap-store）。',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        '你的 Meta 帳號的權杖，由 Meta 的主控台產生，在終端機中上傳時會詢問（meta-horizon-store）。',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Meta 的 ovr-platform-util 程式，以路徑或它在 PATH 中的名稱指定（meta-horizon-store）。',
    "The key that signs an app's updates (updater).": '為應用程式的更新簽署的金鑰（updater）。',
    'The ID of the access key to the bucket that page updates go to (updater).':
        '存放頁面更新的儲存貯體的存取金鑰 ID（updater）。',
    'The secret of that access key (updater).':
        '該存取金鑰的祕密值（updater）。',
    'The keystore of the key that signs an Android app for a store (android-key).':
        '為商店的 Android 應用程式簽署的金鑰所在的金鑰存放區（android-key）。',
    "The key's name in it (android-key).": '金鑰在其中的名稱（android-key）。',
    'Its password (android-key).': '它的密碼（android-key）。',
    "The key's own password, where it has one (android-key).": '金鑰本身的密碼，如果有的話（android-key）。',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Godot 編輯器程式，例如 `/Applications/Godot.app/Contents/MacOS/Godot`（godot）。',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator，例如 `/Applications/MetaXRSimulator.app`（openxr）。',
};
