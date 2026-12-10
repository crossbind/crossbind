// The power extension's page, its README (extensions/power/README.md), in Italian, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Indica a una pagina desktop quando il sistema va in sospensione e si riattiva.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'È inclusa in `@crossbind/extension-app`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    Platforms: 'Piattaforme',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux e Windows, dal momento in cui si apre la prima finestra dell’app.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `without: ['power']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ha il ruolo `power`. Un’estensione con `replaces: 'power'` lo prende; `without: ['power']` in `crossbind.config.js` la esclude. [La guida](/guide/using-extensions/#replace) mostra come, e [il riferimento](/reference/extension-api/host/#the-host-s-own-extensions) a cosa risponde un’estensione sostitutiva.",
    "[The reference](/reference/js/app/#events-and-callbacks) has the app's other events.":
        '[Il riferimento](/reference/js/app/#events-and-callbacks) riporta gli altri eventi dell’app.',
};
