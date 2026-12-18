// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Spanish, keyed by its English.
export default {
    'Menus and tray': 'Menús y bandeja',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'Da a una app de escritorio sus menús, un menú contextual, un menú del Dock, un icono en la bandeja y las notificaciones del sistema, desde su página.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'La página de una app de escritorio define los menús de su ventana, abre un menú donde quien la usa hace clic derecho y pone el icono de la app en la barra de menús o en el área de notificación, todo mediante `@crossbind/extension-app/page`. Sus clics llegan a la página como eventos.',
    "The window's menus": 'Los menús de la ventana',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'Define los menús con `menu.set`, los estándar por su rol, y escucha los clics de tus elementos como el evento `menu`:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        'Para cambiar un elemento, vuelve a definir los menús: cada llamada reemplaza la anterior. En macOS van después del menú de la app, que la app conserva; en Windows y Linux son una barra en la ventana. Formas de los elementos, roles, atajos de teclado y lo que muestra cada plataforma: [Menús](/reference/js/app/#menus).',
    'A context menu': 'Un menú contextual',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` abre un menú donde quien usa la app hace clic derecho, en el punto del evento, y responde con el id del elemento en el que se hizo clic, o `null`. `preventDefault()` evita el menú propio del webview:',
    'iOS and Android apps open no menu of this kind.': 'Las apps de iOS y Android no abren ningún menú de este tipo.',
    "The Dock's menu": 'El menú del Dock',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'En macOS, `menu.setDock` pone elementos en el menú del icono de la app en el Dock, por encima de los del sistema. Sus clics también son el evento `menu`:',
    'Tray and notifications': 'Bandeja y notificaciones',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` pone el icono de la app en la barra de menús de macOS, el área de notificación de Windows o la bandeja de estado de un escritorio Linux, con una información sobre herramientas y un menú, y `notification.show` muestra las notificaciones del sistema. Sus clics también son eventos:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'El icono de la bandeja es el de la app, de `app({ icon })`. Dónde se abre su menú en cada plataforma y cómo macOS pregunta a quien la usa antes de la primera notificación: [Bandeja y notificaciones](/reference/js/app/#tray-and-notifications).',
};
