// The nsis extension's page, its README (extensions/nsis/README.md), in French, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Un programme d’installation Windows, à partir duquel une app Windows se met à jour.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/extension-app`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app that lists `updater()` updates itself from it.":
        'Un build Windows écrit à côté de son dossier un `-setup.exe` au nom de l’app. Il installe l’app pour l’utilisateur courant, avec un raccourci dans le menu Démarrer, ses schémas d’URL et types de fichiers, et un programme de désinstallation\u202f; les Paramètres listent l’app avec l’`author` de `package.json` comme éditeur. Avec une clé de signature dans l’environnement, le programme d’installation et son programme de désinstallation sont signés. Une app Windows qui liste `updater()` se met à jour à partir de lui.',
    Platforms: 'Plateformes',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'Elle fournit dans `third_party/nsis/` la licence de NSIS 3.11 (zlib, et MIT pour son plugin System), dont le programme d’installation contient le stub et les plugins\u202f; sa provenance figure dans son README.',
    'Replace or leave out': 'Remplacer ou omettre',
    "An extension named `nsis` with an installer takes its place, and `without: ['nsis']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Une extension nommée `nsis` dotée d’un installateur prend sa place, et `without: ['nsis']` dans `crossbind.config.js` l’omet. [La référence](/reference/extension-api/publishers/#installers) indique ce que fournit un installateur.",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[La référence](/reference/app/installers/#installers) décrit chaque installateur, et `app({ installers })` nomme ceux que lance un build, comme `['dmg']`.",
};
