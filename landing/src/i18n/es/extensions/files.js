// The files extension's page, its README (extensions/files/README.md), in Spanish, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'Los archivos con los que el sistema abre la app.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Viene con `@crossbind/extension-app`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    Options: 'Opciones',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` enumera los tipos de archivo que abre la app, como `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. La página recibe aquellos cuyo tipo no asume ninguna extensión. La app solo tiene esta extensión donde hay un tipo en la lista.",
    Platforms: 'Plataformas',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS y Android.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `files`. Una extensión con `replaces: 'files'` lo asume; `without: ['files']` en `crossbind.config.js` la omite. Omitirla mientras `app({ fileTypes })` está definido detiene la compilación. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) tiene las reglas de cada plataforma.',
};
