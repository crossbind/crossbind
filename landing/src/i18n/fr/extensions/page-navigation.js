// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in French, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Charge les pages de l’app et les origines qu’elle liste, et ouvre dans le navigateur les autres liens suivis.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    'What it does': 'Ce qu’elle fait',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'Les pages propres à l’app se chargent, tout comme celles des origines que liste `app.navigation.load`. Un lien suivi vers une autre origine s’ouvre dans le navigateur par défaut\u202f; toute autre navigation ne charge rien. Elle tient aussi le rôle `page-authentication` et n’y répond rien\u00a0: l’hôte annule donc les demandes de connexion HTTP et les erreurs de certificat\u202f; une extension qui prend `page-authentication` peut y répondre.',
    Options: 'Options',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`app.navigation.load` liste les origines qui se chargent dans l’app, comme `['https://login.example.com']`.",
    Platforms: 'Plateformes',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows et Android.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient les rôles `page-authentication` et `page-navigation`. Une extension avec `replaces: 'page-authentication'` ne prend que ce rôle, et celle-ci garde les autres\u202f; `app: { without: ['page-navigation'] }` dans `crossbind.config.js` l’omet. L’omettre alors que `app.navigation` est défini arrête le build. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) décrit les hooks auxquels répond un remplaçant.',
};
