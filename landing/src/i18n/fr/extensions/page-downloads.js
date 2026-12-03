// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in French, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'Où vont les téléchargements d’une page, en demandant sur macOS, iOS et Android, et en enregistrant dans Téléchargements sur Linux.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    'What it does': 'Ce qu’elle fait',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        'Un téléchargement que lance la page, comme un lien avec l’attribut `download`, demande où enregistrer\u00a0: dans un panneau d’enregistrement sur macOS, dans la feuille d’exportation du système sur iOS et dans son sélecteur d’emplacement sur Android. Sur Linux, il va dans le dossier Téléchargements.',
    Platforms: 'Plateformes',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS, iOS, Android et Linux\u202f; sur Windows, WebView2 affiche ses propres téléchargements.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `page-downloads`. Une extension avec `replaces: 'page-downloads'` le prend\u202f; `app: { without: ['page-downloads'] }` dans `crossbind.config.js` l’omet. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) décrit les hooks auxquels répond un remplaçant.',
};
