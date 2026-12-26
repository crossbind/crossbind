// The language extension's page, its README (extensions/language/README.md), in Russian, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'Язык приложения, у страницы которого их несколько: он следует за системой пользователя или за языком, выбранным в приложении либо в настройках системы.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        'Оно поставляется с `@crossbind/extension-app`: устанавливать ничего не нужно, и приложение получает его, как только в `crossbind.config.js` перечислены его языки, язык по умолчанию\u00a0— первым:',
    Use: 'Использование',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[Руководство](/guide/app-languages/) показывает его в приложении, а [справочник](/reference/js/app/#language) объясняет, как язык выбирается и хранится.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Оно выполняет роль `language`. Расширение с `replaces: 'language'` забирает её; `without: ['language']` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/using-extensions/#replace), а что отвечает замена\u00a0— [справочник](/reference/extension-api/host/#the-host-s-own-extensions).",
};
