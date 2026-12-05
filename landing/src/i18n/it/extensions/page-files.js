// The page-files extension's page, its README (extensions/page-files/README.md), in Italian, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'La finestra di selezione del sistema per l’input di file di una pagina, su macOS e Android.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    'What it does': 'Cosa fa',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'L’input di file di una pagina apre la finestra di selezione del sistema, con i tipi e la scelta multipla che l’input richiede. La finestra di selezione si chiude se la sua pagina se ne va prima che chi la usa scelga: quando un’altra pagina la sostituisce, la sua origine termina o la sua finestra si chiude.',
    Platforms: 'Piattaforme',
    'macOS and Android; the other webviews show their own picker.':
        'macOS e Android; le altre webview mostrano la propria finestra di selezione.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `page-files`. Un’estensione con `replaces: 'page-files'` lo prende; `app: { without: ['page-files'] }` in `crossbind.config.js` la esclude. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) riporta gli hook a cui risponde un’estensione sostitutiva.',
};
