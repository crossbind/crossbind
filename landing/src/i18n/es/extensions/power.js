// The power extension's page, its README (extensions/power/README.md), in Spanish, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Avisa a una página de escritorio cuando el sistema entra en reposo y se reactiva.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    Platforms: 'Plataformas',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux y Windows, desde que se abre la primera ventana de la app.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Tiene el rol `power`. Una extensión con `replaces: 'power'` lo asume; `app: { without: ['power'] }` en `crossbind.config.js` la omite. [La guía](/guide/extensions/#replace) muestra cómo, y [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), qué responde un reemplazo.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) tiene los demás eventos de la app.',
};
