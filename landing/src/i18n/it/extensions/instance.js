// The instance extension's page, its README (extensions/instance/README.md), in Italian, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Mantiene un’app desktop a una sola istanza, passando gli avvii successivi a quella in esecuzione.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Un avvio successivo porta in primo piano la finestra dell’app in esecuzione e le passa i suoi argomenti.',
    Options: 'Opzioni',
    '`app.singleInstance: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `false` turns that off.':
        '`app.singleInstance: true` mantiene l’app a una sola istanza. Su Windows e Linux un’app con schemi URL o tipi di file la ha senza chiederla, perché lì un link o un file avvia di nuovo l’app; `false` la disattiva.',
    Platforms: 'Piattaforme',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux e Windows. Un telefono mantiene da sé ogni app a una sola istanza.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `app: { without: ['instance'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.singleInstance` is true stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `instance`. Un’estensione con `replaces: 'instance'` lo prende; `app: { without: ['instance'] }` in `crossbind.config.js` la esclude. Escluderla mentre `app.singleInstance` è true ferma la build. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) spiega come viene passato un avvio.',
};
