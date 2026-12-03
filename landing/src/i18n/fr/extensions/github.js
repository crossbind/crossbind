// The github extension's page, its README (extensions/github/README.md), in French, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Place les installateurs et la mise à jour d’une app de bureau sur une release GitHub.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'Un envoi compile l’app de bureau et place ses installateurs, et avec `app.updater` sa mise à jour et le manifeste de celle-ci, sur la release GitHub en brouillon de la version qu’indique `package.json`. Une publication rend le brouillon public, sans compiler.',
    Platforms: 'Plateformes',
    'macOS, Linux and Windows apps.': 'Apps macOS, Linux et Windows.',
    'Replace or leave out': 'Remplacer ou omettre',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Une extension nommée `github` dotée d’un éditeur prend sa place, et `app: { without: ['github'] }` dans `crossbind.config.js` l’omet. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) indique ce que fournit un éditeur.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) décrit le jeton qu’elle requiert et l’adresse vers laquelle pointe `app.updater.url`.',
};
