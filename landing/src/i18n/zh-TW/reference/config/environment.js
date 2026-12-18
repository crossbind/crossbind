// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Environment variables': '環境變數',
    'The environment variables crossbind reads, at build time and in the app.': 'crossbind 在建置時和應用程式中讀取的環境變數。',
    'The environment variables crossbind and the apps it builds read.': 'crossbind 及其建置的應用程式所讀取的環境變數。',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        '開啟這個頁面，而不是 `crossbind://app/`，僅限除錯建置；Vite 外掛會把它設為開發伺服器。',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        '在 iPhone 或 iPad 上的除錯建置中，開發伺服器的位址和連接埠，例如 `192.168.1.6:5173` 或 `[2001:db8::5]:5173`：應用程式會在裝置的 `localhost` 上監聽 `CROSSBIND_APP_URL` 的連接埠，並把那裡的每個連線轉送到開發伺服器。`crossbind app dev -p ios -a device` 會設定它，並把 `CROSSBIND_APP_URL` 設為 `http://localhost:<port>/`。',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        '把頁面的主控台輸出和未捕捉的錯誤寫入應用程式的輸出；開發期間會開啟。Windows 應用程式沒有自己的主控台，因此只會寫入被重新導向的輸出，開發工作階段的輸出就是如此。開啟它時，無法啟動的應用程式只會在輸出中說明原因，不會顯示訊息方塊。',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Android 應用程式以其 activity 的字串 extras 接收它們（`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`），並以標籤 `Crossbind` 寫入 logcat：URL 只能是 `localhost` 上的，主控台輸出只在可除錯的應用程式中寫入。',
};
