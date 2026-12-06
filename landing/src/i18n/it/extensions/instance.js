// The instance extension's page, its README (extensions/instance/README.md), in Italian, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Mantiene un’app desktop a una sola istanza, passando gli avvii successivi a quella in esecuzione.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Arriva con `@crossbind/core-app-host`, che la include in ogni app. Un’app che ne imposta le opzioni la installa e la elenca con esse in `crossbind.config.js`:',
    Use: 'Utilizzo',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Un avvio successivo porta in primo piano la finestra dell’app in esecuzione e le passa i suoi argomenti.',
    Options: 'Opzioni',
    '`single: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `single: false` turns that off.':
        '`single: true` mantiene l’app a una sola istanza. Su Windows e Linux un’app con schemi URL o tipi di file la ha senza chiederla, perché lì un link o un file avvia di nuovo l’app; `single: false` la disattiva.',
    Platforms: 'Piattaforme',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux e Windows. Un telefono mantiene da sé ogni app a una sola istanza.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `without: ['instance']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `instance`. Un’estensione con `replaces: 'instance'` lo prende; `without: ['instance']` in `crossbind.config.js` la esclude. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) spiega come viene passato un avvio.',
};
