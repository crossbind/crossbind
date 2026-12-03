// The shell extension's page, its README (extensions/shell/README.md), in French, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Ouvre des adresses et des fichiers hors de l’app, les montre dans le gestionnaire de fichiers, les met à la corbeille.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    Options: 'Options',
    "`app.openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`app.openPath` liste où `shell.openPath` peut ouvrir des fichiers\u00a0: `data`, `cache`, `logs` et `picked`. Sans cette option, nulle part, car ouvrir un programme l’exécute. `shell.revealInFolder` et `shell.trash` accèdent aux dossiers propres à l’app et à ce qu’une boîte de dialogue a choisi pendant cette exécution. Le code natif de l’app, qui les appelle par leur nom avec `invoke()`, accède à n’importe quel chemin. Une page de rôle `project`, d’une origine que sert une extension, n’accède qu’à `shell.openExternal`, pour une adresse http, https ou mailto, comme toute page.',
    Platforms: 'Plateformes',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` sur macOS, Linux, Windows et iOS\u202f; les autres uniquement sur les plateformes de bureau.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `app: { without: ['shell'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.openPath` lists a place stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `shell`. Une extension avec `replaces: 'shell'` le prend\u202f; `app: { without: ['shell'] }` dans `crossbind.config.js` l’omet. L’omettre alors que `app.openPath` liste un emplacement arrête le build. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) décrit chaque fonction.',
};
