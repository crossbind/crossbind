// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Italian, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Carica le pagine dell’app e le origini che elenca, e apre nel browser gli altri link che l’utente segue.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'È inclusa in `@crossbind/core-app-host`: non c’è nulla da installare né da elencare.',
    'What it does': 'Cosa fa',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'Le pagine dell’app si caricano, e così quelle delle origini elencate in `app.navigation.load`. Un link a un’altra origine seguito dall’utente si apre nel browser predefinito; qualsiasi altra navigazione non carica nulla. Ha anche il ruolo `page-authentication` e lì non risponde nulla, quindi l’host annulla le richieste di autenticazione HTTP e gli errori di certificato; un’estensione che prende `page-authentication` può rispondere.',
    Options: 'Opzioni',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`app.navigation.load` elenca le origini che si caricano nell’app, come `['https://login.example.com']`.",
    Platforms: 'Piattaforme',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows e Android.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ha i ruoli `page-authentication` e `page-navigation`. Un’estensione con `replaces: 'page-authentication'` prende solo quel ruolo, e questa mantiene gli altri; `app: { without: ['page-navigation'] }` in `crossbind.config.js` la esclude. Escluderla mentre `app.navigation` è impostato ferma la build. [La guida](/guide/extensions/#replace) mostra come, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) a cosa risponde un’estensione sostitutiva.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) riporta gli hook a cui risponde un’estensione sostitutiva.',
};
