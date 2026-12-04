// The menu extension's page, its README (extensions/menu/README.md), in Korean, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.": '앱의 메뉴와 상황에 맞는 메뉴, 트레이 아이콘, 시스템 알림.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'ID가 있는 항목을 클릭하면 `menu` 이벤트가 발생하며, `menu.popup`은 페이지의 지점에 상황에 맞는 메뉴를 엽니다.',
    Platforms: '플랫폼',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS, Linux, Windows. `menu.setDock`은 macOS 전용입니다. 휴대폰에서는 모든 호출이 거부됩니다. Linux의 트레이와 알림은 D-Bus를 거치며, Windows 알림은 트레이 아이콘의 풍선으로 표시됩니다.',
    'Replace or leave out': '대체하거나 빼기',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`menu`, `notification`, `tray` 역할을 맡습니다. `replaces: 'menu'` 선언이 있는 확장은 그 역할만 가져가고 나머지는 이 확장이 유지하며, `crossbind.config.js`의 `app: { without: ['menu'] }` 설정으로 이 확장을 뺄 수 있습니다. 방법은 [가이드](/guide/extensions/#replace)에, 대체 확장이 응답해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions)에 있습니다.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        '메뉴 항목은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus)에, 나머지는 [트레이와 알림](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications)에 있습니다.',
};
