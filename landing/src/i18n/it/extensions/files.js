// The files extension's page, its README (extensions/files/README.md), in Italian, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'I file con cui il sistema apre l’app.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'È inclusa in `@crossbind/extension-app`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    Options: 'Opzioni',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` elenca i tipi di file che l’app apre, come `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. La pagina riceve quelli che non prende il tipo di nessuna estensione. L’app ha questa estensione solo dove è elencato un tipo.",
    Platforms: 'Piattaforme',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS e Android.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ha il ruolo `files`. Un’estensione con `replaces: 'files'` lo prende; `without: ['files']` in `crossbind.config.js` la esclude. Escluderla mentre `app({ fileTypes })` è impostato ferma la build. [La guida](/guide/using-extensions/#replace) mostra come, e [il riferimento](/reference/extension-api/host/#the-host-s-own-extensions) a cosa risponde un’estensione sostitutiva.",
    "[The reference](/reference/app/links/#files) has each platform's rules.":
        '[Il riferimento](/reference/app/links/#files) riporta le regole di ogni piattaforma.',
};
