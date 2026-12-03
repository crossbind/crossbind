// The zip extension's page, its README (extensions/zip/README.md), in French, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.':
        'Un zip Windows, pour qui se passe de programme d’installation.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Un build Windows produit un `.zip` de l’app signée à côté de son dossier. Il n’enregistre rien sur le système.',
    Platforms: 'Plateformes',
    'Windows, x64 and arm64.': 'Windows, x64 et arm64.',
    'Replace or leave out': 'Remplacer ou omettre',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Une extension nommée `zip` dotée d’un installateur prend sa place, et `app: { without: ['zip'] }` dans `crossbind.config.js` l’omet. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) indique ce que fournit un installateur.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) décrit chaque installateur, et `app.installers` nomme ceux que lance un build, comme `['dmg']`.",
};
