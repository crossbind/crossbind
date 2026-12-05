// The dialog extension's page, its README (extensions/dialog/README.md), in Italian, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'Finestre di apertura e di messaggio ovunque, finestre di salvataggio sul desktop.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    Use: 'Utilizzo',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        'Le Promise di `dialog.open` e `dialog.save` si risolvono con ciò che l’utente ha scelto, o con `null` quando annulla; quella di `dialog.message` con l’indice del pulsante cliccato. Un file scelto da una finestra di dialogo è uno che le funzioni `shell` della pagina possono raggiungere durante questa esecuzione. Si mostra una finestra di dialogo alla volta, e un’altra viene rifiutata mentre è aperta, ma una richiesta mentre si sta ancora chiudendo una finestra di messaggio la cui chiamata è stata annullata la attende, poi si mostra.',
    Platforms: 'Piattaforme',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` e `dialog.message` su macOS, Linux, Windows, iOS e Android; `dialog.save` su macOS, Linux e Windows.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'Su un telefono, `dialog.open` mostra il selettore di documenti del sistema, senza titolo, e fornisce copie dei file scelti in una cartella temporanea che il sistema può svuotare. Con `directory: true` un’app iOS riceve la cartella stessa, che raggiunge mentre è in esecuzione; Android sceglie solo file. Android filtra per tipo dove conosce il tipo di un’estensione di file, e altrimenti offre qualsiasi file. Un telefono salva i file della pagina come download: il foglio di esportazione su iOS, il selettore di salvataggio su Android.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `dialog`. Un’estensione con `replaces: 'dialog'` lo prende; `app: { without: ['dialog'] }` in `crossbind.config.js` la esclude. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) riporta ogni opzione.',
};
