// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in French, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.':
        'Une archive Linux, à partir de laquelle une app Linux se met à jour.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Un build Linux produit un `.tar.gz` au nom de l’app à côté de son dossier\u00a0: l’app elle-même, qui se décompresse partout où l’on peut écrire et n’enregistre rien sur le système. Une app Linux avec `app.updater` s’en sert pour se mettre à jour.',
    Platforms: 'Plateformes',
    'Linux, x64 and arm64.': 'Linux, x64 et arm64.',
    'Replace or leave out': 'Remplacer ou omettre',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Une extension nommée `tar-gz` dotée d’un installateur prend sa place, et `app: { without: ['tar-gz'] }` dans `crossbind.config.js` l’omet. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) indique ce que fournit un installateur.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) décrit chaque installateur, et `app.installers` nomme ceux que lance un build, comme `['dmg']`.",
};
