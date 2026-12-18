// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Russian, keyed by its English.
export default {
    'Menus and tray': 'Меню и трей',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'Дайте десктопному приложению меню, контекстное меню, меню в Dock, значок в трее и системные уведомления прямо из его страницы.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'Страница десктопного приложения задаёт меню своего окна, открывает меню там, где пользователь щёлкает правой кнопкой мыши, и помещает значок приложения в строку меню или в область уведомлений, и всё это через `@crossbind/extension-app/page`. Щелчки по ним доходят до страницы как события.',
    "The window's menus": 'Меню окна',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'Задайте меню с помощью `menu.set`, стандартные\u00a0— по их роли, и слушайте щелчки по своим пунктам как событие `menu`:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        'Чтобы изменить пункт, задайте меню заново: каждый вызов заменяет предыдущий. На macOS они идут после меню приложения, которое приложение сохраняет; на Windows и Linux это строка в окне. Формы пунктов, роли, сочетания клавиш и то, что показывает каждая платформа: [Меню](/reference/js/app/#menus).',
    'A context menu': 'Контекстное меню',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` открывает меню там, где пользователь щёлкает правой кнопкой мыши, в точке события, и возвращает id выбранного пункта или `null`. `preventDefault()` не даёт появиться собственному меню webview:',
    'iOS and Android apps open no menu of this kind.': 'Приложения для iOS и Android такое меню не открывают.',
    "The Dock's menu": 'Меню Dock',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'На macOS `menu.setDock` добавляет пункты в меню значка приложения в Dock, над системными. Щелчки по ним\u00a0— тоже событие `menu`:',
    'Tray and notifications': 'Трей и уведомления',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` помещает значок приложения в строку меню macOS, в область уведомлений Windows или в системный трей рабочего стола Linux, с подсказкой и меню, а `notification.show` показывает системные уведомления. Щелчки по ним\u00a0— тоже события:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'Значок в трее\u00a0— значок приложения из `app({ icon })`. Где открывается его меню на каждой платформе и как macOS спрашивает пользователя перед первым уведомлением: [Трей и уведомления](/reference/js/app/#tray-and-notifications).',
};
