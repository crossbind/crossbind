// The page-files extension's page, its README (extensions/page-files/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.": '在 macOS 和 Android 上，為頁面的檔案輸入提供系統的選擇器。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    'What it does': '作用',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        '頁面的檔案輸入會開啟系統的選擇器，並套用輸入欄位要求的類型和多選設定。如果在使用者選取之前頁面就離開了（被其他頁面取代、它的來源結束，或它的視窗關閉），選擇器也會關閉。',
    Platforms: '平台',
    'macOS and Android; the other webviews show their own picker.': 'macOS 和 Android；其他 webview 會顯示它們自己的選擇器。',
    'Replace or leave out': '取代或移除',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `page-files` 角色。帶有 `replaces: 'page-files'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['page-files'] }` 則會移除它。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代者需要回應的 hook。',
};
