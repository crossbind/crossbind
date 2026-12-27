// The snap extension's page, its README (extensions/snap/README.md), in Traditional Chinese, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.": 'Linux 應用程式的 snap，嚴格隔離，用於 Snap Store。',
    npm: 'npm',
    Source: '來源',
    Use: '用法',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        '之後，Linux 建置會在應用程式資料夾旁寫出一個以應用程式及其架構命名的 `.snap`。其中只有應用程式本身：WebKitGTK 和 GTK 來自 snapd 隨它一起安裝的 GNOME 執行環境 snap。',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        '在 Linux 電腦上用 `sudo snap install --dangerous ./my-app-linux-x64.snap` 試用，再用 [`snapStore()`](/guide/snap-store/) 把它送到 Snap Store。',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        '應用程式由商店更新。`1.2.3-beta.1` 這類預先發行版本只能進入 `edge` 和 `beta` 頻道。',
    Permissions: '權限',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'snap 只能存取其 plug 列出的內容。視窗、聲音、網路、登入和使用者的檔案，應用程式不必詢問即可使用。`plugs` 按 [snapd 中的名稱](https://snapcraft.io/docs/supported-interfaces)加入其他權限，例如 `camera` 和 `audio-record`。這兩項由使用者在系統設定中或用 `sudo snap connect my-app:camera` 開啟，然後重新開啟應用程式。',
    Platforms: '平台',
    'Linux, x64 and arm64.': 'Linux（x64 和 arm64）。',
    'Replace or leave out': '取代或移除',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "名為 `snap` 且帶有安裝程式的擴充功能會取代它，`crossbind.config.js` 中的 `without: ['snap']` 則會移除它。[參考文件](/reference/extension-api/publishers/#installers)說明了這類擴充功能要提供什麼。",
};
