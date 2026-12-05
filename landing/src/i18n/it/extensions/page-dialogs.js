// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Italian, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        'alert, confirm e prompt di una pagina, come finestre di dialogo di sistema.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    'What it does': 'Cosa fa',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        '`alert()`, `confirm()` e `prompt()` della pagina appaiono come finestre di dialogo proprie del sistema, sotto il nome dell’app, o per una pagina di un’origine servita da un’estensione sotto l’etichetta di quell’origine, e la pagina attende la loro risposta, come in un browser.',
    Platforms: 'Piattaforme',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows e Android.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha il ruolo `page-dialogs`. Un’estensione con `replaces: 'page-dialogs'` lo prende; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` la esclude. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) riporta gli hook a cui risponde un’estensione sostitutiva.',
};
