// The power extension's page, its README (extensions/power/README.md), in Spanish, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Avisa a una página de escritorio cuando el sistema entra en reposo y se reactiva.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Viene con `@crossbind/extension-app`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    Platforms: 'Plataformas',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux y Windows, desde que se abre la primera ventana de la app.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `without: ['power']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Tiene el rol `power`. Una extensión con `replaces: 'power'` lo asume; `without: ['power']` en `crossbind.config.js` la omite. [La guía](/guide/using-extensions/#replace) muestra cómo, y [la referencia](/reference/extension-api/host/#the-host-s-own-extensions), qué responde un reemplazo.",
    "[The reference](/reference/js/app/#events-and-callbacks) has the app's other events.":
        '[La referencia](/reference/js/app/#events-and-callbacks) tiene los demás eventos de la app.',
};
