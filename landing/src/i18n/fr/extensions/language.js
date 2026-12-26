// The language extension's page, its README (extensions/language/README.md), in French, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'La langue d’une app dont la page en a plusieurs\u00a0: elle suit le système, ou la langue choisie dans l’app ou dans les réglages du système.',
    npm: 'npm',
    Source: 'Code source',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        'Elle est fournie avec `@crossbind/extension-app`\u00a0: il n’y a rien à installer, et une app l’a dès que son `crossbind.config.js` liste ses langues, celle par défaut en premier\u00a0:',
    Use: 'Utilisation',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[Le guide](/guide/app-languages/) la montre dans une app, et [la référence](/reference/js/app/#language) indique comment la langue est choisie et gardée.',
    'Replace or leave out': 'Remplacer ou omettre',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Elle tient le rôle `language`. Une extension avec `replaces: 'language'` le prend\u202f; `without: ['language']` dans `crossbind.config.js` l’omet. [Le guide](/guide/using-extensions/#replace) montre comment procéder, et [la référence](/reference/extension-api/host/#the-host-s-own-extensions) ce à quoi répond un remplaçant.",
};
