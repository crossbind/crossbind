// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        '頁面下載的檔案存到哪裡：在 macOS、iOS 和 Android 上會詢問使用者，在 Linux 上則存到「下載」資料夾。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    'What it does': '作用',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        '頁面發起的下載（例如帶有 `download` 屬性的連結）會詢問要存到哪裡：在 macOS 上是儲存面板，在 iOS 上是系統的匯出表單，在 Android 上是系統的儲存選擇器。在 Linux 上，檔案會存到使用者的「下載」資料夾。',
    Platforms: '平台',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS、iOS、Android 和 Linux；在 Windows 上，WebView2 會顯示它自己的下載介面。',
    'Replace or leave out': '取代或移除',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `page-downloads` 角色。帶有 `replaces: 'page-downloads'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['page-downloads'] }` 則會移除它。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代者需要回應的 hook。',
};
