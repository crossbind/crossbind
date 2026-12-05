// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        '載入應用程式的頁面和它列出的來源，並在瀏覽器中開啟使用者點選的其他連結。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    'What it does': '作用',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        '應用程式自己的頁面會載入，`app.navigation.load` 列出之來源的頁面也會載入。使用者點選指向其他來源的連結時，會在預設瀏覽器中開啟；其他任何導覽都不會載入任何內容。它也擔任 `page-authentication` 角色，但在那裡不回應任何要求，所以宿主會取消 HTTP 登入和憑證錯誤；接手 `page-authentication` 的擴充功能可以回應它們。',
    Options: '選項',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`app.navigation.load` 列出會在應用程式中載入的來源，例如 `['https://login.example.com']`。",
    Platforms: '平台',
    'macOS, iOS, Linux, Windows and Android.': 'macOS、iOS、Linux、Windows 和 Android。',
    'Replace or leave out': '取代或移除',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `page-authentication` 和 `page-navigation` 角色。帶有 `replaces: 'page-authentication'` 的擴充功能只會接手那一個角色，其餘角色仍由這個擴充功能擔任；`crossbind.config.js` 中的 `app: { without: ['page-navigation'] }` 則會移除它。在設定了 `app.navigation` 時移除它，會讓建置停止。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代者需要回應的 hook。',
};
