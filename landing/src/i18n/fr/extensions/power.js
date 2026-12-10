// The power extension's page, its README (extensions/power/README.md), in French, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Indique à la page d’une app de bureau quand le système se met en veille et se réveille.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Elle est fournie avec `@crossbind/extension-app`\u00a0: il n’y a rien à installer ni à déclarer.',
    Use: 'Utilisation',
    Platforms: 'Plateformes',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux et Windows, dès l’ouverture de la première fenêtre de l’app.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `without: ['power']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Elle tient le rôle `power`. Une extension avec `replaces: 'power'` le prend\u202f; `without: ['power']` dans `crossbind.config.js` l’omet. [Le guide](/guide/using-extensions/#replace) montre comment procéder, et [la référence](/reference/extension-api/host/#the-host-s-own-extensions) ce à quoi répond un remplaçant.",
    "[The reference](/reference/js/app/#events-and-callbacks) has the app's other events.":
        '[La référence](/reference/js/app/#events-and-callbacks) décrit les autres événements de l’app.',
};
