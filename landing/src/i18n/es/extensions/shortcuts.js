// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Spanish, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'Las acciones rápidas del icono de una app de teléfono.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    Options: 'Opciones',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` enumera las acciones rápidas del icono de la app, como `[{ type: 'new-note', title: 'New note' }]`. La app solo tiene esta extensión donde hay una en la lista.",
    Platforms: 'Plataformas',
    'iOS and Android.': 'iOS y Android.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `shortcuts`. Una extensión con `replaces: 'shortcuts'` lo asume; `app: { without: ['shortcuts'] }` en `crossbind.config.js` la omite. Omitirla mientras `app.shortcutItems` está definido detiene la compilación. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) explica lo que admite un elemento.',
};
