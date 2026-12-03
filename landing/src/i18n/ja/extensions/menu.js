// The menu extension's page, its README (extensions/menu/README.md), in Japanese, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.": 'アプリのメニューとコンテキストメニュー、トレイアイコン、システム通知。',
    npm: 'npm',
    Source: 'ソース',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'id を持つ項目がクリックされると `menu` イベントになります。`menu.popup` は、ページ上の位置にコンテキストメニューを開きます。',
    Platforms: 'プラットフォーム',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS、Linux、Windows で使え、`menu.setDock` は macOS だけです。スマートフォンでは、どの呼び出しも拒否されます。Linux のトレイとその通知は D-Bus を通り、Windows の通知はトレイアイコンのバルーンとして表示されます。',
    'Replace or leave out': '置き換えと除外',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "この拡張機能は `menu`、`notification`、`tray` の役割を担います。`replaces: 'menu'` を持つ拡張機能はその役割だけを置き換え、残りはこの拡張機能が担います。`crossbind.config.js` の `app: { without: ['menu'] }` で除外できます。方法は[ガイド](/guide/extensions/#replace)に、置き換える拡張機能が応えるべきことは [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) にあります。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        'メニューの項目は [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) に、残りは[トレイと通知](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications)にあります。',
};
