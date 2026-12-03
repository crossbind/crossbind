// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in German, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Lädt die Seiten der App und die Ursprünge, die sie auflistet, und öffnet andere angeklickte Links im Browser.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    'What it does': 'Was sie tut',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'Die eigenen Seiten der App werden geladen, ebenso die der Ursprünge, die `app.navigation.load` auflistet. Ein angeklickter Link zu einem anderen Ursprung öffnet sich im Standardbrowser; jede andere Navigation lädt nichts. Sie hat auch `page-authentication` und beantwortet dort nichts, daher bricht der Host HTTP-Anmeldungen und Zertifikatsfehler ab; eine Erweiterung, die `page-authentication` übernimmt, kann sie beantworten.',
    Options: 'Optionen',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`app.navigation.load` listet die Ursprünge auf, die in der App geladen werden, etwa `['https://login.example.com']`.",
    Platforms: 'Plattformen',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows und Android.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rollen `page-authentication` und `page-navigation`. Eine Erweiterung mit `replaces: 'page-authentication'` übernimmt nur diese Rolle, und diese Erweiterung behält die übrigen; `app: { without: ['page-navigation'] }` in `crossbind.config.js` lässt sie weg. Sie wegzulassen, während `app.navigation` gesetzt ist, stoppt den Build. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) enthält die Hooks, die ein Ersatz beantwortet.',
};
