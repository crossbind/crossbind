// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Italian, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'Le azioni rapide dell’icona di un’app per telefono.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    Options: 'Opzioni',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` elenca le azioni rapide dell’icona dell’app, come `[{ type: 'new-note', title: 'New note' }]`. L’app ha questa estensione solo dove ne è elencata una.",
    Platforms: 'Piattaforme',
    'iOS and Android.': 'iOS e Android.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `shortcuts`. Un’estensione con `replaces: 'shortcuts'` lo prende; `app: { without: ['shortcuts'] }` in `crossbind.config.js` la esclude. Escluderla mentre `app.shortcutItems` è impostato ferma la build. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) riporta ciò che accetta una voce.',
};
