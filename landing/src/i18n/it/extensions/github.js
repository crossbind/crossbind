// The github extension's page, its README (extensions/github/README.md), in Italian, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Mette gli installer e l’aggiornamento di un’app desktop in una release GitHub.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'Un caricamento compila l’app desktop e mette i suoi installer, e con `app.updater` il suo aggiornamento e il manifest dell’aggiornamento, nella bozza di release GitHub della versione indicata da `package.json`. Un rilascio pubblica la bozza, senza build.',
    Platforms: 'Piattaforme',
    'macOS, Linux and Windows apps.': 'App macOS, Linux e Windows.',
    'Replace or leave out': 'Sostituire o escludere',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Un’estensione chiamata `github` con un modulo di pubblicazione ne prende il posto, e `app: { without: ['github'] }` in `crossbind.config.js` la esclude. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) spiega cosa deve fornire.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) riporta il token che richiede e l’indirizzo a cui punta `app.updater.url`.',
};
