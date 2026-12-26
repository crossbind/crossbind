// The language extension's page, its README (extensions/language/README.md), in German, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'Die Sprache einer App, deren Seite mehrere hat: Sie folgt dem System oder der Wahl, die in der App oder in den Systemeinstellungen getroffen wurde.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        'Sie kommt mit `@crossbind/extension-app`: Es gibt nichts zu installieren, und eine App hat sie, sobald ihre `crossbind.config.js` ihre Sprachen auflistet, die Standardsprache zuerst:',
    Use: 'Verwendung',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[Der Leitfaden](/guide/app-languages/) zeigt sie in einer App, und [die Referenz](/reference/js/app/#language) sagt, wie die Sprache gewählt und gemerkt wird.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `language`. Eine Erweiterung mit `replaces: 'language'` übernimmt sie; `without: ['language']` in `crossbind.config.js` lässt sie weg. [Der Leitfaden](/guide/using-extensions/#replace) zeigt, wie, und [die Referenz](/reference/extension-api/host/#the-host-s-own-extensions), was ein Ersatz beantwortet.",
};
