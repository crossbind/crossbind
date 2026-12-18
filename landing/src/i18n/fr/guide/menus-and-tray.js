// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in French, keyed by its English.
export default {
    'Menus and tray': 'Menus et zone de notification',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'Donnez à une app de bureau ses menus, un menu contextuel, un menu du Dock, une icône dans la zone de notification et les notifications du système, depuis sa page.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'La page d’une app de bureau définit les menus de sa fenêtre, ouvre un menu là où l’on fait un clic droit, et place l’icône de l’app dans la barre des menus ou la zone de notification, le tout via `@crossbind/extension-app/page`. Les clics sur ces éléments arrivent à la page sous forme d’événements.',
    "The window's menus": 'Les menus de la fenêtre',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'Définissez les menus avec `menu.set`, les menus standard par leur rôle, et écoutez les clics sur vos éléments sous la forme de l’événement `menu`\u00a0:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        'Pour modifier un élément, redéfinissez les menus\u00a0: chaque appel remplace le précédent. Sous macOS, ils suivent le menu de l’app, que l’app conserve\u202f; sous Windows et Linux, ils forment une barre dans la fenêtre. Formes des éléments, rôles, raccourcis clavier et ce qu’affiche chaque plateforme\u00a0: [Menus](/reference/js/app/#menus).',
    'A context menu': 'Un menu contextuel',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` ouvre un menu là où l’on fait un clic droit, au point de l’événement, et renvoie l’id de l’élément cliqué, ou `null`. `preventDefault()` empêche l’affichage du menu propre à la webview\u00a0:',
    'iOS and Android apps open no menu of this kind.': 'Les apps iOS et Android n’ouvrent aucun menu de ce type.',
    "The Dock's menu": 'Le menu du Dock',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'Sous macOS, `menu.setDock` place des éléments dans le menu de l’icône de l’app dans le Dock, au-dessus de ceux du système. Les clics sur ces éléments sont aussi l’événement `menu`\u00a0:',
    'Tray and notifications': 'Zone de notification et notifications',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` place l’icône de l’app dans la barre des menus de macOS, la zone de notification de Windows ou celle d’un bureau Linux, avec une info-bulle et un menu, et `notification.show` affiche les notifications du système. Les clics sur ces éléments sont aussi des événements\u00a0:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'L’icône de la zone de notification est celle de l’app, issue de `app({ icon })`. Où son menu s’ouvre sur chaque plateforme, et comment macOS demande l’accord de la personne qui utilise l’app avant la première notification\u00a0: [Zone de notification et notifications](/reference/js/app/#tray-and-notifications).',
};
