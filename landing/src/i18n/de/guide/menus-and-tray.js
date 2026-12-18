// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in German, keyed by its English.
export default {
    'Menus and tray': 'Menüs und Tray',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'Gib einer Desktop-App von ihrer Seite aus ihre Menüs, ein Kontextmenü, ein Dock-Menü, ein Tray-Symbol und die Benachrichtigungen des Systems.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'Die Seite einer Desktop-App legt die Menüs ihres Fensters fest, öffnet ein Menü dort, wo mit der rechten Maustaste geklickt wird, und legt das Symbol der App in die Menüleiste oder den Infobereich, alles über `@crossbind/extension-app/page`. Ihre Klicks erreichen die Seite als Ereignisse.',
    "The window's menus": 'Die Menüs des Fensters',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'Lege die Menüs mit `menu.set` fest, die Standardmenüs über ihre Rolle, und horche auf die Klicks deiner Einträge als Ereignis `menu`:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        'Um einen Eintrag zu ändern, lege die Menüs erneut fest: Jeder Aufruf ersetzt den vorigen. Unter macOS folgen sie dem App-Menü, das die App behält; unter Windows und Linux sind sie eine Leiste im Fenster. Formen der Einträge, Rollen, Tastenkürzel und was jede Plattform zeigt: [Menüs](/reference/js/app/#menus).',
    'A context menu': 'Ein Kontextmenü',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` öffnet ein Menü dort, wo mit der rechten Maustaste geklickt wird, am Punkt des Ereignisses, und antwortet mit der ID des angeklickten Eintrags oder `null`. `preventDefault()` hält das eigene Menü der Webview fern:',
    'iOS and Android apps open no menu of this kind.': 'iOS- und Android-Apps öffnen kein Menü dieser Art.',
    "The Dock's menu": 'Das Menü des Docks',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'Unter macOS legt `menu.setDock` Einträge in das Menü des Dock-Symbols der App, über die eigenen des Systems. Ihre Klicks sind ebenfalls das Ereignis `menu`:',
    'Tray and notifications': 'Tray und Benachrichtigungen',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` legt das Symbol der App in die Menüleiste von macOS, den Infobereich von Windows oder den Statusbereich eines Linux-Desktops, mit einem Tooltip und einem Menü, und `notification.show` zeigt die Benachrichtigungen des Systems. Ihre Klicks sind ebenfalls Ereignisse:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'Das Tray-Symbol ist das der App, aus `app({ icon })`. Wo sich sein Menü auf jeder Plattform öffnet und wie macOS vor der ersten Benachrichtigung nachfragt: [Tray und Benachrichtigungen](/reference/js/app/#tray-and-notifications).',
};
