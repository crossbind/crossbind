// The shell extension's page, its README (extensions/shell/README.md), in Italian, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Apre indirizzi e file fuori dall’app, li mostra nel file manager e li sposta nel cestino.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Arriva con `@crossbind/core-app-host`, che la include in ogni app. Un’app che ne imposta le opzioni la installa e la elenca con esse in `crossbind.config.js`:',
    Use: 'Utilizzo',
    Options: 'Opzioni',
    "`openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`openPath` elenca dove `shell.openPath` può aprire file: `data`, `cache`, `logs` e `picked`. Senza, da nessuna parte, perché aprire un programma lo esegue. `shell.revealInFolder` e `shell.trash` raggiungono le cartelle dell’app e ciò che una finestra di dialogo ha scelto durante questa esecuzione. Il codice nativo dell’app, chiamandole per nome con `invoke()`, raggiunge qualsiasi percorso. Una pagina del ruolo `project`, di un’origine servita da un’estensione, raggiunge solo `shell.openExternal`, per un indirizzo http, https o mailto come qualsiasi pagina.',
    Platforms: 'Piattaforme',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` su macOS, Linux, Windows e iOS; le altre solo sul desktop.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `without: ['shell']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `shell`. Un’estensione con `replaces: 'shell'` lo prende; `without: ['shell']` in `crossbind.config.js` la esclude. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) riporta ogni funzione.',
};
