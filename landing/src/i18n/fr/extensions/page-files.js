// The page-files extension's page, its README (extensions/page-files/README.md), in French, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'Le sélecteur du système pour le champ de fichier d’une page, sur macOS et Android.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/extension-app`\u00a0: il n’y a rien à installer ni à déclarer.',
    'What it does': 'Ce qu’elle fait',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'Le champ de fichier d’une page ouvre le sélecteur du système, avec les types et le choix multiple que demande le champ. Le sélecteur se ferme si sa page disparaît avant qu’un choix soit fait\u00a0: quand une autre page la remplace, que son origine prend fin ou que sa fenêtre se ferme.',
    Platforms: 'Plateformes',
    'macOS and Android; the other webviews show their own picker.':
        'macOS et Android\u202f; les autres webviews affichent leur propre sélecteur.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `without: ['page-files']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Elle tient le rôle `page-files`. Une extension avec `replaces: 'page-files'` le prend\u202f; `without: ['page-files']` dans `crossbind.config.js` l’omet. [Le guide](/guide/using-extensions/#replace) montre comment procéder, et [la référence](/reference/extension-api/host/#the-host-s-own-extensions) ce à quoi répond un remplaçant.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        '[La référence](/reference/extension-api/page/#the-page-s-requests) décrit les hooks auxquels répond un remplaçant.',
};
