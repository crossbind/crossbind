// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in French, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'Les actions rapides de l’icône d’une app mobile.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    Options: 'Options',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` liste les actions rapides de l’icône de l’app, comme `[{ type: 'new-note', title: 'New note' }]`. L’app n’inclut cette extension que si une action y figure.",
    Platforms: 'Plateformes',
    'iOS and Android.': 'iOS et Android.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `shortcuts`. Une extension avec `replaces: 'shortcuts'` le prend\u202f; `app: { without: ['shortcuts'] }` dans `crossbind.config.js` l’omet. L’omettre alors que `app.shortcutItems` est défini arrête le build. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) décrit ce qu’accepte un élément.',
};
