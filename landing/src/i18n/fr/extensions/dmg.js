// The dmg extension's page, its README (extensions/dmg/README.md), in French, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.':
        'Une image disque macOS, qui est aussi ce qu’Apple notarise.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'Un build macOS produit un `.dmg` au nom de l’app à côté de celle-ci\u00a0: une fenêtre avec l’app et un lien vers Applications, sur lequel on la fait glisser. Avec un Developer ID et une clé App Store Connect, c’est l’image disque qu’Apple notarise.',
    Platforms: 'Plateformes',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Remplacer ou omettre',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Une extension nommée `dmg` dotée d’un installateur prend sa place, et `app: { without: ['dmg'] }` dans `crossbind.config.js` l’omet. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) indique ce que fournit un installateur.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) décrit chaque installateur, et `app.installers` nomme ceux que lance un build, comme `['dmg']`.",
};
