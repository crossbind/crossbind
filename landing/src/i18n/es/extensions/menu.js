// The menu extension's page, its README (extensions/menu/README.md), in Spanish, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'Los menús y menús contextuales de la app, el icono en la bandeja y las notificaciones del sistema.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'Un clic en un elemento con ID es el evento `menu`; `menu.popup` abre un menú contextual en el punto indicado de la página.',
    Platforms: 'Plataformas',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS, Linux y Windows; `menu.setDock` es solo de macOS. En un teléfono, cada llamada se rechaza. La bandeja de Linux y sus notificaciones pasan por D-Bus, y una notificación de Windows se muestra como un globo del icono de la bandeja.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene los roles `menu`, `notification` y `tray`. Una extensión con `replaces: 'menu'` asume solo ese rol, y esta conserva los demás; `app: { without: ['menu'] }` en `crossbind.config.js` la omite. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) tiene los elementos de los menús, y [Bandeja y notificaciones](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications), el resto.',
};
