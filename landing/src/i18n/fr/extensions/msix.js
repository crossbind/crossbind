// The msix extension's page, its README (extensions/msix/README.md), in French, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Le paquet MSIX d’une app Windows\u00a0: pour le Microsoft Store, qui le signe, l’héberge et le met à jour, ou distribué directement, signé avec la clé de l’app.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Pour le Store, `app.windows.msix` dans `crossbind.config.js` donne l’identité qu’affiche la page «\u00a0Product identity\u00a0» de l’Espace partenaires (Partner Center) une fois le nom de l’app réservé comme «\u00a0MSIX or PWA app\u00a0»\u00a0:',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'Un build Windows produit alors, à côté du dossier de l’app, un `.msix` non signé au nom de l’app et de son architecture, que l’Espace partenaires accepte et que le Store signe.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'Un paquet à distribuer directement, avec `msix` dans `app.installers` et sans `app.windows.msix`, prend l’identifiant de l’app comme nom et tire son éditeur du certificat de la clé de signature de l’app (`CROSSBIND_WINDOWS_SIGNING_*`), qui le signe aussi. Windows l’installe là où ce certificat est approuvé.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'La version est celle de `package.json`, sous la forme `1.2.3.0`. Une préversion comme `1.2.3-beta.1` arrête le build, car le Store ne peut pas la distinguer de la version finale.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        'Les logos viennent de `app.icon`, et les schémas d’URL et types de fichiers de `app.urlSchemes` et `app.fileTypes`. L’app s’ouvre aussi par le nom de son exécutable, en alias d’exécution.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'Une app installée depuis son paquet ne se met pas à jour elle-même\u00a0: la promesse de `updater.check()` y est rejetée, et c’est le Store, ou un paquet plus récent, qui la met à jour.',
    Platforms: 'Plateformes',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 ou version ultérieure, x64 et arm64.',
    'Replace or leave out': 'Remplacer ou omettre',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Une extension nommée `msix` dotée d’un installateur prend sa place, et `app: { without: ['msix'] }` dans `crossbind.config.js` l’omet. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) indique ce que fournit un installateur.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) décrit chaque installateur.',
};
