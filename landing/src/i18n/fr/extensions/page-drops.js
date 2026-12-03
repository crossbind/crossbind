// The page-drops extension's page, its README (extensions/page-drops/README.md), in French, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'Les chemins des fichiers déposés sur la page d’une app de bureau, qu’une page web ne reçoit jamais.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    'What it does': 'Ce qu’elle fait',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'Quand des fichiers sont déposés sur la page d’une app de bureau, la page reçoit l’événement `drop`, `{ paths, x, y }`\u00a0: leurs chemins absolus, qu’une page web ne reçoit jamais, et l’endroit où ils ont été déposés. L’événement `drop` propre à la page se déclenche toujours, avec ses objets `File`.',
    Platforms: 'Plateformes',
    'macOS, Linux and Windows.': 'macOS, Linux et Windows.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `app: { without: ['page-drops'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `page-drops`. Une extension avec `replaces: 'page-drops'` le prend\u202f; `app: { without: ['page-drops'] }` dans `crossbind.config.js` l’omet. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) décrit les hooks auxquels répond un remplaçant.',
};
