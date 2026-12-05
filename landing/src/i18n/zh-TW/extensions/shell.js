// The shell extension's page, its README (extensions/shell/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        '在應用程式之外開啟網址和檔案、在檔案管理員中顯示它們、把它們移到垃圾桶。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    Options: '選項',
    "`app.openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`app.openPath` 列出 `shell.openPath` 可以開啟檔案的位置：`data`、`cache`、`logs` 和 `picked`。沒有設定它時，哪裡都不能開啟，因為開啟程式就等於執行它。`shell.revealInFolder` 和 `shell.trash` 可以存取應用程式自己的資料夾，以及這次執行期間對話框選取的項目。應用程式的原生程式碼用 `invoke()` 依名稱呼叫這些函式時，可以存取任何路徑。角色為 `project`、來源由某個擴充功能提供的頁面，只能使用 `shell.openExternal`，而且和任何頁面一樣，只能開啟 http、https 或 mailto 位址。',
    Platforms: '平台',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` 適用於 macOS、Linux、Windows 和 iOS；其他函式只適用於桌面。',
    'Replace or leave out': '取代或移除',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `app: { without: ['shell'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.openPath` lists a place stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `shell` 角色。帶有 `replaces: 'shell'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['shell'] }` 則會移除它。在 `app.openPath` 列出了某個位置時移除它，會讓建置停止。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) 說明了每個函式。',
};
