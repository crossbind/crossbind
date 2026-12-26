// The language extension's page, its README (extensions/language/README.md), in Polish, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'Język aplikacji, której strona ma ich kilka: podąża za systemem użytkownika albo za językiem wybranym w aplikacji lub w ustawieniach systemu.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        'Jest dostarczane z pakietem `@crossbind/extension-app`: nie trzeba niczego instalować, a aplikacja ma je, gdy jej `crossbind.config.js` wymienia jej języki, z domyślnym na początku:',
    Use: 'Użycie',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[Przewodnik](/guide/app-languages/) pokazuje je w aplikacji, a [dokumentacja referencyjna](/reference/js/app/#language) opisuje, jak język jest wybierany i przechowywany.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Pełni rolę `language`. Rozszerzenie z `replaces: 'language'` ją przejmuje; `without: ['language']` w `crossbind.config.js` je pomija. [Przewodnik](/guide/using-extensions/#replace) pokazuje, jak to zrobić, a [dokumentacja referencyjna](/reference/extension-api/host/#the-host-s-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
};
