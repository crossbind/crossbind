// The back extension's page, its README (extensions/back/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.": 'Android 的返回鍵：頁面顯示可以用返回鍵關閉的內容時，會由頁面接管。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)` 回傳的 Promise 會在應用程式為頁面接管返回鍵後解析，值是用來釋放返回鍵的函式。接管期間，每次按下返回鍵都只會呼叫 `listener`，不做其他任何事：頁面的瀏覽記錄維持原樣，應用程式也會留在前景。有多個接管者時，只有最新的那一個會收到返回鍵；它釋放之後，下一次返回鍵會由它之前的那一個收到。鍵盤顯示時，返回鍵屬於鍵盤，和沒有任何接管者時一樣：它會收起鍵盤，任何 listener 都收不到；下一次返回鍵才屬於最新的接管者。沒有接管者時，返回鍵屬於應用程式本身：先在頁面的瀏覽記錄中返回上一頁，沒有記錄時則透過系統自己的返回操作離開應用程式，並顯示系統的離開動畫。',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        '釋放用的函式不會回傳任何值，可以重複呼叫。頁面因為重新載入或前往其他頁面而離開時，會釋放它接管的一切。拋出錯誤的 `listener` 不會讓返回鍵被釋放，它的錯誤和任何未捕捉的錯誤一樣，由頁面處理。',
    Platforms: '平台',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android，適用於角色為 `app` 的頁面：其他角色的頁面（例如 crossbind 應用程式中某個專案的頁面）會被拒絕，並附上宿主關於角色的錯誤訊息。macOS、iOS、Linux 和 Windows 沒有返回鍵：在這些平台上，`back.take` 會解析為一個什麼也不做的函式，不會向應用程式要求任何東西，也永遠不會呼叫 `listener`。',
    'Replace or leave out': '取代或移除',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `back` 角色。帶有 `replaces: 'back'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['back'] }` 則會移除它。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) 列出了應用程式的其他函式。',
};
