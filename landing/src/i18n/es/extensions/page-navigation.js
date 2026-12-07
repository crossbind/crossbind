// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Spanish, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Carga las páginas de la app y los orígenes que enumera, y abre en el navegador los demás enlaces que sigue el usuario.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Viene con `@crossbind/extension-app`, que la incluye en cada app. Una app que establece sus opciones la instala y la incluye con ellas en `crossbind.config.js`:',
    'What it does': 'Qué hace',
    "The app's own pages load, and so do those of the origins `load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'Se cargan las páginas propias de la app, y también las de los orígenes que enumera `load`. Un enlace a otro origen que sigue el usuario se abre en el navegador predeterminado; cualquier otra navegación no carga nada. También tiene `page-authentication` y allí no responde nada, así que el host cancela los inicios de sesión HTTP y los errores de certificado; una extensión que asuma `page-authentication` puede responderlos.',
    Options: 'Opciones',
    "`load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`load` enumera los orígenes que se cargan en la app, como `['https://login.example.com']`.",
    Platforms: 'Plataformas',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows y Android.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `without: ['page-navigation']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene los roles `page-authentication` y `page-navigation`. Una extensión con `replaces: 'page-authentication'` toma solo ese rol, y esta conserva el resto; `without: ['page-navigation']` en `crossbind.config.js` la deja fuera. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a qué responde un reemplazo.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tiene los hooks que responde un reemplazo.',
};
