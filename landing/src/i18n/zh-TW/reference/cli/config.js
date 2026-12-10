// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Chinese (Taiwan), keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        '讀寫 ~/.crossbind/config.json 中的本機設定，並列出所有鍵。',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` 會讀寫這台機器的設定，它們保存在 `~/.crossbind/config.json` 中。',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        '印出 `<key>` 以及名稱中包含它的每個鍵的值和預設值。',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        '在 `~/.crossbind/config.json` 中設定一個鍵。不明的鍵會被拒絕。',
    'Removes a key, so its default applies again.': '移除一個鍵，讓它的預設值重新生效。',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        '印出本機設定（`system`，預設）。`all` 會加上專案解析後的設定，`project` 則只印出專案設定，所以這兩者都需要一個專案。',
    'Lists every key with its description and default.': '列出每個鍵及其說明和預設值。',
    'The keys:': '可用的鍵：',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        '工具鏈步驟的執行位置：`DOCKER_RUN`、`DOCKER_EXEC`、`LOCAL` 或 `REMOTE`。環境變數：`CROSSBIND_RUNNER`。',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        '`RUNNER=REMOTE` 使用的執行器位址。環境變數：加上 `CROSSBIND_` 前綴的同名變數。',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        '帳號指令和雲端建置所使用的 crossbind cloud。環境變數：`CROSSBIND_CLOUD_URL`。',
    'The Xcode development team iOS builds sign with.': 'iOS 建置簽署時使用的 Xcode 開發團隊。',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        '這台機器的上傳金鑰（用來簽署 Android 應用程式的發行版及其 Google Play bundle），以及它在金鑰庫中的別名；`crossbind app key upload` 會同時設定兩者。環境變數：`CROSSBIND_ANDROID_KEYSTORE` 和 `CROSSBIND_ANDROID_KEY_ALIAS`。',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        '`crossbind app upload` 透過這台機器的 `gcloud` 登入、以其身分上傳到 Google Play 的服務帳戶的電子郵件地址，因此不存在該帳戶的任何金鑰。環境變數：`CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`。',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        '在沒有 `gcloud` 的地方（例如 CI 中）使用的該服務帳戶的 JSON 金鑰。環境變數：`CROSSBIND_GOOGLE_PLAY_KEY`。',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'App Store Connect API 金鑰的 `.p8` 檔案路徑：`crossbind app store --send` 和 `crossbind app release` 用它存取 App Store Connect，上傳用它取代 Xcode 的帳號，Apple 也用它為 macOS 應用程式公證。`crossbind config set` 會保存完整路徑，絕不保存金鑰本身的文字。環境變數：`CROSSBIND_APPLE_API_KEY`。',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        '金鑰的 ID（如果檔名是 App Store Connect 給的 `AuthKey_<key id>.p8`，檔名本身就會給出 ID），以及 App Store Connect 在金鑰清單上方顯示的 issuer ID。環境變數：`CROSSBIND_APPLE_API_KEY_ID` 和 `CROSSBIND_APPLE_API_ISSUER`。',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        '本機的 wasi-sdk（34 或更新版本），用於 `RUNNER=LOCAL` 下的 WASI 建置。環境變數：`CROSSBIND_WASI_SDK_PATH`。',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        '拉取固定版本映像檔時使用的 registry 前綴；版本固定的摘要值保持不變。環境變數：`CROSSBIND_REGISTRY_MIRROR`。',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        '用來取代固定版本映像檔的映像檔。沒有版本固定的摘要值，建置就不再能重現。環境變數：`CROSSBIND_IMAGE_WEB` 等。',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        '執行器權杖不是設定鍵：`CROSSBIND_TOKEN` 和 `CROSSBIND_TOKEN_<IMAGE>` 只來自環境變數。',
};
