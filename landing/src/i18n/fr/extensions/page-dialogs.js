// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in French, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        'Les fonctions alert, confirm et prompt d’une page, sous forme de boîtes de dialogue du système.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    'What it does': 'Ce qu’elle fait',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        'Les `alert()`, `confirm()` et `prompt()` de la page s’affichent sous forme de boîtes de dialogue propres au système, sous le nom de l’app ou, pour une page d’une origine que sert une extension, sous le libellé de cette origine, et la page attend leur réponse, comme dans un navigateur.',
    Platforms: 'Plateformes',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows et Android.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `page-dialogs`. Une extension avec `replaces: 'page-dialogs'` le prend\u202f; `app: { without: ['page-dialogs'] }` dans `crossbind.config.js` l’omet. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) décrit les hooks auxquels répond un remplaçant.',
};
