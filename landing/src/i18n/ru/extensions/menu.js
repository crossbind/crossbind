// The menu extension's page, its README (extensions/menu/README.md), in Russian, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'Меню и контекстные меню приложения, значок в трее и системные уведомления.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'Нажатие на пункт с id\u00a0— это событие `menu`; `menu.popup` открывает контекстное меню в точке страницы.',
    Platforms: 'Платформы',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS, Linux и Windows; `menu.setDock` есть только на macOS. На телефоне каждый вызов отклоняется. Трей и уведомления в Linux работают через D-Bus, а уведомление в Windows показывается как всплывающая подсказка значка в трее.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роли `menu`, `notification` и `tray`. Расширение с `replaces: 'menu'` забирает только эту роль, а остальные остаются у этого; `app: { without: ['menu'] }` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        'Пункты меню описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus), а остальное\u00a0— в разделе [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications).',
};
