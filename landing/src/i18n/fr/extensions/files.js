// The files extension's page, its README (extensions/files/README.md), in French, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'Les fichiers avec lesquels le système ouvre l’app.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/extension-app`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    Options: 'Options',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` liste les types de fichiers que l’app ouvre, comme `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. La page reçoit les fichiers qu’aucun type d’une extension ne prend en charge. L’app n’inclut cette extension que si un type y figure.",
    Platforms: 'Plateformes',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS et Android.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `files`. Une extension avec `replaces: 'files'` le prend\u202f; `without: ['files']` dans `crossbind.config.js` l’omet. L’omettre alors que `app({ fileTypes })` est défini arrête le build. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) décrit les règles de chaque plateforme.',
};
