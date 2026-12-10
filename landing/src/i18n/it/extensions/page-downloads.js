// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Italian, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'Dove vanno i download di una pagina: chiede su macOS, iOS e Android e salva nella cartella dei download su Linux.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'È inclusa in `@crossbind/extension-app`: non c’è nulla da installare né da elencare.',
    'What it does': 'Cosa fa',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        'Un download avviato dalla pagina, come un link con l’attributo `download`, chiede dove salvare: in un pannello di salvataggio su macOS, nel foglio di esportazione del sistema su iOS e nel suo selettore di salvataggio su Android. Su Linux va nella cartella dei download dell’utente.',
    Platforms: 'Piattaforme',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS, iOS, Android e Linux; su Windows, WebView2 mostra i propri download.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `without: ['page-downloads']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ha il ruolo `page-downloads`. Un’estensione con `replaces: 'page-downloads'` lo prende; `without: ['page-downloads']` in `crossbind.config.js` la esclude. [La guida](/guide/using-extensions/#replace) mostra come, e [il riferimento](/reference/extension-api/host/#the-host-s-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[Il riferimento](/reference/extension-api/page/#the-page-s-requests) riporta gli hook a cui risponde un’estensione sostitutiva.',
};
