// The menu extension's page, its README (extensions/menu/README.md), in Italian, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'I menu e i menu contestuali dell’app, l’icona nell’area di notifica e le notifiche di sistema.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'Un clic su una voce con un id è l’evento `menu`; `menu.popup` apre un menu contestuale nel punto della pagina.',
    Platforms: 'Piattaforme',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS, Linux e Windows; `menu.setDock` è solo di macOS. Su un telefono ogni chiamata viene rifiutata. L’area di notifica di Linux e le sue notifiche passano per D-Bus, e una notifica Windows appare come fumetto dell’icona nell’area di notifica.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha i ruoli `menu`, `notification` e `tray`. Un’estensione con `replaces: 'menu'` prende solo quel ruolo, e questa mantiene gli altri; `app: { without: ['menu'] }` in `crossbind.config.js` la esclude. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) riporta le voci dei menu, e [Area di notifica e notifiche](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) il resto.',
};
