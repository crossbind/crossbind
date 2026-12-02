// The github extension's page, its README (extensions/github/README.md), in Spanish, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Pone los instaladores y la actualización de una app de escritorio en una release de GitHub.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Viene con `@crossbind/core-app-host`: no hay nada que instalar ni enumerar.',
    Use: 'Uso',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'Una subida compila la app de escritorio y pone sus instaladores y, con `app.updater`, su actualización y el manifiesto de la actualización, en la release de GitHub en borrador de la versión que indica `package.json`. Una publicación publica el borrador, sin compilar.',
    Platforms: 'Plataformas',
    'macOS, Linux and Windows apps.': 'Apps de macOS, Linux y Windows.',
    'Replace or leave out': 'Reemplazar u omitir',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Una extensión llamada `github` con un publicador ocupa su lugar, y `app: { without: ['github'] }` en `crossbind.config.js` la omite. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) explica qué debe aportar.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) explica el token que necesita y la dirección a la que apunta `app.updater.url`.',
};
