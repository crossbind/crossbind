// The instance extension's page, its README (extensions/instance/README.md), in French, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Limite une app de bureau à une seule instance, en transmettant les lancements suivants à celle qui s’exécute.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/core-app-host`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Un lancement ultérieur met au premier plan la fenêtre de l’app en cours d’exécution et lui transmet ses arguments.',
    Options: 'Options',
    '`app.singleInstance: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `false` turns that off.':
        '`app.singleInstance: true` limite l’app à une seule instance. Sur Windows et Linux, une app avec des schémas d’URL ou des types de fichiers en bénéficie d’office, car un lien ou un fichier y relance l’app\u202f; `false` désactive ce comportement.',
    Platforms: 'Plateformes',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux et Windows. Un téléphone limite de lui-même chaque app à une seule instance.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `app: { without: ['instance'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.singleInstance` is true stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Elle tient le rôle `instance`. Une extension avec `replaces: 'instance'` le prend\u202f; `app: { without: ['instance'] }` dans `crossbind.config.js` l’omet. L’omettre alors que `app.singleInstance` vaut true arrête le build. [Le guide](/guide/extensions/#replace) montre comment procéder, et [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) ce à quoi répond un remplaçant.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) décrit comment un lancement est transmis.',
};
