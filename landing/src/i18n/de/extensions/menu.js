// The menu extension's page, its README (extensions/menu/README.md), in German, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'Die Menüs und Kontextmenüs der App, das Tray-Symbol und Systembenachrichtigungen.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/extension-app`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'Ein Klick auf einen Eintrag mit einer ID ist das Ereignis `menu`; `menu.popup` öffnet ein Kontextmenü an einem Punkt der Seite.',
    Platforms: 'Plattformen',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS, Linux und Windows; `menu.setDock` gibt es nur unter macOS. Auf einem Smartphone wird jeder Aufruf abgelehnt. Das Tray-Symbol unter Linux und seine Benachrichtigungen laufen über D-Bus, und eine Benachrichtigung unter Windows erscheint als Sprechblase des Tray-Symbols.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `without: ['menu']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Sie hat die Rollen `menu`, `notification` und `tray`. Eine Erweiterung mit `replaces: 'menu'` übernimmt nur diese Rolle, und diese Erweiterung behält die übrigen; `without: ['menu']` in `crossbind.config.js` lässt sie weg. [Der Leitfaden](/guide/using-extensions/#replace) zeigt, wie, und [die Referenz](/reference/extension-api/host/#the-host-s-own-extensions), was ein Ersatz beantwortet.",
    "[The reference](/reference/js/app/#menus) has the menus' items, and [Tray and notifications](/reference/js/app/#tray-and-notifications) the rest.":
        '[Die Referenz](/reference/js/app/#menus) enthält die Einträge der Menüs und [Tray und Benachrichtigungen](/reference/js/app/#tray-and-notifications) den Rest.',
};
