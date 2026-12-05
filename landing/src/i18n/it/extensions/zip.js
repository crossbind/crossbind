// The zip extension's page, its README (extensions/zip/README.md), in Italian, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.':
        'Uno zip per Windows, per chi non vuole un programma di installazione.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Una build Windows scrive accanto alla cartella dell’app un archivio `.zip` dell’app firmata. Non registra nulla nel sistema.',
    Platforms: 'Piattaforme',
    'Windows, x64 and arm64.': 'Windows, x64 e arm64.',
    'Replace or leave out': 'Sostituire o escludere',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Un’estensione chiamata `zip` con un installer ne prende il posto, e `app: { without: ['zip'] }` in `crossbind.config.js` la esclude. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) spiega cosa deve fornire.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) elenca ogni installer, e `app.installers` indica quelli che una build esegue, come `['dmg']`.",
};
