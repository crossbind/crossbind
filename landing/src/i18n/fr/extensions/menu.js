// The menu extension's page, its README (extensions/menu/README.md), in French, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'Les menus et menus contextuels de l’app, l’icône de la zone de notification et les notifications système.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'Un clic sur un élément doté d’un id déclenche l’événement `menu`\u202f; `menu.popup` ouvre un menu contextuel à un point de la page.',
    Platforms: 'Plateformes',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS, Linux et Windows\u202f; `menu.setDock` est propre à macOS. Sur un téléphone, chaque appel est rejeté. Sur Linux, la zone de notification et ses notifications passent par D-Bus, et une notification Windows s’affiche dans une bulle de l’icône de la zone de notification.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient les rôles `menu`, `notification` et `tray`. Une extension avec `replaces: 'menu'` ne prend que ce rôle, et celle-ci garde les autres\u202f; `app: { without: ['menu'] }` dans `crossbind.config.js` l’omet. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) décrit les éléments des menus, et sa section [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) le reste.',
};
