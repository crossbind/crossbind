// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Spanish, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        'Los alert, confirm y prompt de una página, como diálogos del sistema.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    'What it does': 'Qué hace',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        'Los `alert()`, `confirm()` y `prompt()` de la página se muestran como diálogos propios del sistema, con el nombre de la app o, para una página de un origen que sirve una extensión, con la etiqueta de ese origen, y la página espera su respuesta, como en un navegador.',
    Platforms: 'Plataformas',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows y Android.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `page-dialogs`. Una extensión con `replaces: 'page-dialogs'` lo asume; `app: { without: ['page-dialogs'] }` en `crossbind.config.js` la omite. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) tiene los hooks que responde un reemplazo.',
};
