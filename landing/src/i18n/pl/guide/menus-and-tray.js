// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Polish, keyed by its English.
export default {
    'Menus and tray': 'Menu i zasobnik systemowy',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'Daj aplikacji desktopowej menu, menu kontekstowe, menu w Docku, ikonę w zasobniku systemowym i powiadomienia systemowe z poziomu jej strony.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'Strona aplikacji desktopowej ustawia menu swojego okna, otwiera menu tam, gdzie użytkownik kliknie prawym przyciskiem myszy, i umieszcza ikonę aplikacji na pasku menu lub w obszarze powiadomień, a wszystko to przez `@crossbind/extension-app/page`. Kliknięcia docierają do strony jako zdarzenia.',
    "The window's menus": 'Menu okna',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'Ustaw menu przez `menu.set`, standardowe przez ich rolę, i nasłuchuj kliknięć swoich pozycji jako zdarzenia `menu`:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        'Aby zmienić pozycję, ustaw menu ponownie: każde wywołanie zastępuje poprzednie. W systemie macOS następują po menu aplikacji, które aplikacja zachowuje; w systemach Windows i Linux są paskiem w oknie. Kształty pozycji, role, skróty klawiaturowe i to, co pokazuje każda platforma: [Menu](/reference/js/app/#menus).',
    'A context menu': 'Menu kontekstowe',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` otwiera menu tam, gdzie użytkownik kliknie prawym przyciskiem myszy, w punkcie zdarzenia, i zwraca identyfikator klikniętej pozycji albo `null`. `preventDefault()` nie dopuszcza własnego menu komponentu WebView:',
    'iOS and Android apps open no menu of this kind.': 'Aplikacje iOS i Android nie otwierają takiego menu.',
    "The Dock's menu": 'Menu w Docku',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'W systemie macOS `menu.setDock` umieszcza pozycje w menu ikony aplikacji w Docku, nad pozycjami systemowymi. Ich kliknięcia to również zdarzenie `menu`:',
    'Tray and notifications': 'Zasobnik systemowy i powiadomienia',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` umieszcza ikonę aplikacji na pasku menu systemu macOS, w obszarze powiadomień systemu Windows lub w zasobniku systemowym pulpitu Linux, z etykietką narzędzia i menu, a `notification.show` pokazuje powiadomienia systemowe. Ich kliknięcia też są zdarzeniami:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'Ikona w zasobniku to ikona aplikacji z `app({ icon })`. Gdzie otwiera się jej menu na każdej platformie i jak macOS pyta użytkownika przed pierwszym powiadomieniem: [Zasobnik systemowy i powiadomienia](/reference/js/app/#tray-and-notifications).',
};
