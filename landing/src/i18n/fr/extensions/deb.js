// The deb extension's page, its README (extensions/deb/README.md), in French, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Un paquet Debian pour Linux, dont les dépendances apportent WebKitGTK.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Un build Linux produit un `.deb` au nom de l’app à côté de son dossier. Ses dépendances apportent WebKitGTK et GTK, sur lesquels repose l’app, ainsi que tout ce que listent ses extensions.',
    Platforms: 'Plateformes',
    'Linux, x64 and arm64.': 'Linux, x64 et arm64.',
    'Replace or leave out': 'Remplacer ou omettre',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Une extension nommée `deb` dotée d’un installateur prend sa place, et `app: { without: ['deb'] }` dans `crossbind.config.js` l’omet. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) indique ce que fournit un installateur.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) décrit chaque installateur, et `app.installers` nomme ceux que lance un build, comme `['dmg']`.",
};
