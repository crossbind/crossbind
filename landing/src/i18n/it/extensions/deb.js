// The deb extension's page, its README (extensions/deb/README.md), in Italian, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Un pacchetto Debian per Linux, le cui dipendenze portano WebKitGTK.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Una build Linux scrive accanto alla cartella dell’app un `.deb` con il nome dell’app. Le sue dipendenze portano il WebKitGTK e il GTK su cui gira l’app, e ciò che elencano le sue estensioni.',
    Platforms: 'Piattaforme',
    'Linux, x64 and arm64.': 'Linux, x64 e arm64.',
    'Replace or leave out': 'Sostituire o escludere',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Un’estensione chiamata `deb` con un installer ne prende il posto, e `app: { without: ['deb'] }` in `crossbind.config.js` la esclude. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) spiega cosa deve fornire.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) elenca ogni installer, e `app.installers` indica quelli che una build esegue, come `['dmg']`.",
};
