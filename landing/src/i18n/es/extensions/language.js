// The language extension's page, its README (extensions/language/README.md), in Spanish, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'El idioma de una app cuya página tiene varios: sigue al sistema de su usuario, o el que elija en la app o en los ajustes del sistema.',
    npm: 'npm',
    Source: 'Código fuente',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        'Viene con `@crossbind/extension-app`: no hay nada que instalar, y una app la tiene en cuanto su `crossbind.config.js` enumera sus idiomas, con el predeterminado primero:',
    Use: 'Uso',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[La guía](/guide/app-languages/) la muestra en una app, y [la referencia](/reference/js/app/#language) explica cómo se elige y se guarda el idioma.',
    'Replace or leave out': 'Reemplazar u omitir',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Tiene el rol `language`. Una extensión con `replaces: 'language'` lo asume; `without: ['language']` en `crossbind.config.js` la omite. [La guía](/guide/using-extensions/#replace) muestra cómo, y [la referencia](/reference/extension-api/host/#the-host-s-own-extensions), qué responde un reemplazo.",
};
