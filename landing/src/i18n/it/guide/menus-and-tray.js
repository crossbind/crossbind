// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Italian, keyed by its English.
export default {
    'Menus and tray': 'Menu e area di notifica',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'Dai a un’app desktop i suoi menu, un menu contestuale, un menu del Dock, un’icona nell’area di notifica e le notifiche di sistema, dalla sua pagina.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'La pagina di un’app desktop imposta i menu della sua finestra, apre un menu dove chi la usa fa clic con il pulsante destro e mette l’icona dell’app nella barra dei menu o nell’area di notifica, tutto tramite `@crossbind/extension-app/page`. I loro clic arrivano alla pagina come eventi.',
    "The window's menus": 'I menu della finestra',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'Imposta i menu con `menu.set`, quelli standard tramite il loro ruolo, e ascolta i clic sulle tue voci come evento `menu`:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        'Per cambiare una voce, imposta di nuovo i menu: ogni chiamata sostituisce la precedente. Su macOS seguono il menu dell’app, che l’app mantiene; su Windows e Linux sono una barra nella finestra. Forme delle voci, ruoli, tasti di scelta rapida e ciò che mostra ogni piattaforma: [Menu](/reference/js/app/#menus).',
    'A context menu': 'Un menu contestuale',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` apre un menu dove chi usa l’app fa clic con il pulsante destro, nel punto dell’evento, e risponde con l’id della voce cliccata, oppure `null`. `preventDefault()` tiene lontano il menu della webview stessa:',
    'iOS and Android apps open no menu of this kind.': 'Le app iOS e Android non aprono menu di questo tipo.',
    "The Dock's menu": 'Il menu del Dock',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'Su macOS, `menu.setDock` mette delle voci nel menu dell’icona dell’app nel Dock, sopra quelle del sistema. Anche i loro clic sono l’evento `menu`:',
    'Tray and notifications': 'Area di notifica e notifiche',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` mette l’icona dell’app nella barra dei menu di macOS, nell’area di notifica di Windows o nell’area di stato di un desktop Linux, con una descrizione comando e un menu, e `notification.show` mostra le notifiche di sistema. Anche i loro clic sono eventi:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'L’icona dell’area di notifica è quella dell’app, da `app({ icon })`. Dove si apre il suo menu su ogni piattaforma, e come macOS chiede il permesso a chi usa l’app prima della prima notifica: [Area di notifica e notifiche](/reference/js/app/#tray-and-notifications).',
};
