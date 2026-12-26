// The language extension's page, its README (extensions/language/README.md), in Italian, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'La lingua di un’app la cui pagina ne ha più di una: segue il sistema di chi la usa, o la lingua scelta nell’app o nelle impostazioni del sistema.',
    npm: 'npm',
    Source: 'Codice sorgente',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        'È inclusa in `@crossbind/extension-app`: non c’è nulla da installare, e un’app ce l’ha appena il suo `crossbind.config.js` elenca le sue lingue, con quella predefinita per prima:',
    Use: 'Utilizzo',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[La guida](/guide/app-languages/) la mostra in un’app, e [il riferimento](/reference/js/app/#language) spiega come la lingua viene scelta e conservata.',
    'Replace or leave out': 'Sostituire o escludere',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Ha il ruolo `language`. Un’estensione con `replaces: 'language'` lo prende; `without: ['language']` in `crossbind.config.js` la esclude. [La guida](/guide/using-extensions/#replace) mostra come, e [il riferimento](/reference/extension-api/host/#the-host-s-own-extensions) a cosa risponde un’estensione sostitutiva.",
};
