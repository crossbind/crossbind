// The links extension's page, its README (extensions/links/README.md), in French, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.':
        'Schémas d’URL et, sur un téléphone, liens https de vos sites.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/extension-app`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'En écoutant d’abord, puis en demandant, on ne manque aucun lien, y compris celui avec lequel l’app a été lancée.',
    Options: 'Options',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` nomme les schémas dont les liens ouvrent l’app, comme `['myapp']`, et, sur iOS et Android, `app({ links })` les liens https de vos sites, comme `['example.com/invite']`. L’app n’inclut cette extension que si l’une de ces options est définie.",
    Platforms: 'Plateformes',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'Schémas d’URL sur macOS, Linux, Windows, iOS et Android\u202f; liens https sur iOS et Android.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `links`. Une extension avec `replaces: 'links'` le prend\u202f; `without: ['links']` dans `crossbind.config.js` l’omet. L’omettre alors que `app({ urlSchemes })` ou `app({ links })` est défini arrête le build. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) décrit les règles de chacun.',
};
