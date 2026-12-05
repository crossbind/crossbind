// The menu extension's page, its README (extensions/menu/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.": '應用程式的選單和內容選單、系統匣圖示和系統通知。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        '點選有 id 的項目會觸發 `menu` 事件；`menu.popup` 會在頁面上的某個點開啟內容選單。',
    Platforms: '平台',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS、Linux 和 Windows；`menu.setDock` 只適用於 macOS。在手機上，每次呼叫都會被拒絕。Linux 的系統匣及其通知透過 D-Bus 運作，Windows 的通知則會顯示為系統匣圖示的氣球提示。',
    'Replace or leave out': '取代或移除',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它擔任 `menu`、`notification` 和 `tray` 角色。帶有 `replaces: 'menu'` 的擴充功能只會接手那一個角色，其餘角色仍由這個擴充功能擔任；`crossbind.config.js` 中的 `app: { without: ['menu'] }` 則會移除它。[指南](/guide/extensions/#replace)說明了做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 則說明了替代者需要回應什麼。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) 說明了選單的項目，其餘內容則在 [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) 中。',
};
