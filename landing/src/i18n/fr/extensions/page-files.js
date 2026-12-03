// The page-files extension's page, its README (extensions/page-files/README.md), in French, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'Le sélecteur du système pour le champ de fichier d’une page, sur macOS et Android.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    'What it does': 'Ce qu’elle fait',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'Le champ de fichier d’une page ouvre le sélecteur du système, avec les types et le choix multiple que demande le champ. Le sélecteur se ferme si sa page disparaît avant qu’un choix soit fait\u00a0: quand une autre page la remplace, que son origine prend fin ou que sa fenêtre se ferme.',
    Platforms: 'Plateformes',
    'macOS and Android; the other webviews show their own picker.':
        'macOS et Android\u202f; les autres webviews affichent leur propre sélecteur.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `page-files`. Une extension avec `replaces: 'page-files'` le prend\u202f; `app: { without: ['page-files'] }` dans `crossbind.config.js` l’omet. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) décrit les hooks auxquels répond un remplaçant.',
};
