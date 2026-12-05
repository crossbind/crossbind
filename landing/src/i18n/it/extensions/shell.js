// The shell extension's page, its README (extensions/shell/README.md), in Italian, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Apre indirizzi e file fuori dall’app, li mostra nel file manager e li sposta nel cestino.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    Options: 'Opzioni',
    "`app.openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`app.openPath` elenca dove `shell.openPath` può aprire file: `data`, `cache`, `logs` e `picked`. Senza, da nessuna parte, perché aprire un programma lo esegue. `shell.revealInFolder` e `shell.trash` raggiungono le cartelle dell’app e ciò che una finestra di dialogo ha scelto durante questa esecuzione. Il codice nativo dell’app, chiamandole per nome con `invoke()`, raggiunge qualsiasi percorso. Una pagina del ruolo `project`, di un’origine servita da un’estensione, raggiunge solo `shell.openExternal`, per un indirizzo http, https o mailto come qualsiasi pagina.',
    Platforms: 'Piattaforme',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` su macOS, Linux, Windows e iOS; le altre solo sul desktop.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `app: { without: ['shell'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.openPath` lists a place stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `shell`. Un’estensione con `replaces: 'shell'` lo prende; `app: { without: ['shell'] }` in `crossbind.config.js` la esclude. Escluderla mentre `app.openPath` elenca un luogo ferma la build. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) riporta ogni funzione.',
};
