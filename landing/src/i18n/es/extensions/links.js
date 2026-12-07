// The links extension's page, its README (extensions/links/README.md), in Spanish, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.':
        'Esquemas de URL y, en un teléfono, los enlaces https de tus sitios.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Viene con `@crossbind/extension-app`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'Escuchar primero y preguntar después no pierde ningún enlace, ni siquiera aquel con el que se abrió la app.',
    Options: 'Opciones',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` nombra los esquemas cuyos enlaces abren la app, como `['myapp']`, y en iOS y Android, `app({ links })`, los enlaces https de tus sitios, como `['example.com/invite']`. La app solo tiene esta extensión donde se define alguno de ellos.",
    Platforms: 'Plataformas',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'Esquemas de URL en macOS, Linux, Windows, iOS y Android; enlaces https en iOS y Android.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `links`. Una extensión con `replaces: 'links'` lo asume; `without: ['links']` en `crossbind.config.js` la omite. Omitirla mientras `app({ urlSchemes })` o `app({ links })` está definido detiene la compilación. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) tiene las reglas de cada uno.',
};
