// The dialog extension's page, its README (extensions/dialog/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.': '所有平台上的開啟對話框和訊息對話框，以及桌面上的儲存對話框。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` 和 `dialog.save` 會解析為使用者選取的項目，使用者取消時則為 `null`；`dialog.message` 會解析為使用者按下之按鈕的索引。對話框選取的檔案，在這次執行期間可以由頁面的 `shell` 函式存取。一次只會顯示一個對話框，顯示期間要求的另一個對話框會被拒絕；不過，如果某個訊息對話框的呼叫已取消、但它仍在關閉中，這時要求的對話框會等它關閉後再顯示。',
    Platforms: '平台',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` 和 `dialog.message` 適用於 macOS、Linux、Windows、iOS 和 Android；`dialog.save` 適用於 macOS、Linux 和 Windows。',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        '在手機上，`dialog.open` 會顯示系統的文件選擇器（不含標題），並把選取之檔案的副本放在系統可能會清空的暫存資料夾中。使用 `directory: true` 時，iOS 應用程式會取得資料夾本身，並可在執行期間存取它；Android 則只能選取檔案。Android 會在它知道某個副檔名的類型時依類型篩選，否則會提供所有檔案。手機會把頁面的檔案當成下載項目儲存：在 iOS 上是匯出表單，在 Android 上是儲存選擇器。',
    'Replace or leave out': '取代或移除',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `dialog` 角色。帶有 `replaces: 'dialog'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['dialog'] }` 則會移除它。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) 列出了所有選項。',
};
