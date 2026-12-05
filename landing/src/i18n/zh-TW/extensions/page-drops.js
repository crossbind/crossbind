// The page-drops extension's page, its README (extensions/page-drops/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.': '拖放到桌面頁面上之檔案的路徑，這是網頁永遠拿不到的。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    'What it does': '作用',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        '使用者把檔案拖放到桌面頁面上時，頁面會收到 `drop` 事件 `{ paths, x, y }`：檔案的絕對路徑（這是網頁永遠拿不到的），以及拖放的位置。頁面自己的 `drop` 事件仍然會觸發，並附帶它的 `File`。',
    Platforms: '平台',
    'macOS, Linux and Windows.': 'macOS、Linux 和 Windows。',
    'Replace or leave out': '取代或移除',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `app: { without: ['page-drops'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `page-drops` 角色。帶有 `replaces: 'page-drops'` 的擴充功能會接手這個角色；`crossbind.config.js` 中的 `app: { without: ['page-drops'] }` 則會移除它。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代者需要回應的 hook。',
};
