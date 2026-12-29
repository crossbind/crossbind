// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        '把 Android 應用程式送到 Meta Horizon Store 的測試頻道，並把測試人員手上的版本發布給所有人。',
    npm: 'npm',
    Source: '來源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        '這會用應用程式的套件管理工具安裝它，並把它列在應用程式的 `crossbind.config.js` 中：',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` 是 Meta 主控台在 Development › API 下顯示的 App ID。`ageGroup` 是 `TEENS_AND_ADULTS`、`MIXED_AGES` 或 `CHILDREN`。',
    Use: '用法',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        '上傳會建置 APK，用應用程式的發布金鑰簽署，並把它放到測試頻道：除非 `--channel` 指定其他頻道，否則為 `alpha`。`store/meta-horizon-store/release_notes.txt` 中的文字會作為版本資訊一起送出。發布會在不需要建置的情況下，把測試頻道中最新的組建複製到商店。也要在主控台邀請你自己的帳號加入測試頻道：Meta 只向成員顯示該頻道的組建，而發布需要能看到它們。',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        '在主控台按下 Submit for Review 後，新的應用程式會進入 Meta 的審查。Meta 核准之後，發布會一次提供給所有人。應用程式的頁面、圖片和分階段發布只能在主控台設定。從驗證你的組織到審查，[指南](/guide/meta-horizon-store/)說明了整個過程。',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        '上傳會執行 [Meta 的 `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/)，它來自 PATH，或來自 `crossbind config set OVR_PLATFORM_UTIL` 指定的位置。在終端機中，上傳會詢問你帳號的權杖（由主控台在 Account › Account settings 下產生），並把它保存在系統鑰匙圈中。CI 需設定 `CROSSBIND_META_HORIZON_STORE_TOKEN`。Meta 的程式在命令列上接收權杖，執行期間這台機器的其他使用者可以看到它。',
    Platforms: '平台',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        '一個 Android 應用程式：透過 [`quest()`](/extensions/quest/) 顯示在視窗中，或帶有 VR 場景。',
};
