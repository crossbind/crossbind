// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Russian, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Загружает страницы приложения и перечисленные им источники, а другие ссылки, по которым переходит пользователь, открывает в браузере.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Оно поставляется с `@crossbind/extension-app`, который включает его в каждое приложение. Приложение, задающее его опции, устанавливает его и добавляет в список вместе с ними в `crossbind.config.js`:',
    'What it does': 'Что оно делает',
    "The app's own pages load, and so do those of the origins `load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'Загружаются собственные страницы приложения, а также страницы источников, перечисленных в `load`. Ссылка на другой источник, по которой переходит пользователь, открывается в браузере по умолчанию; любая другая навигация ничего не загружает. Оно также выполняет роль `page-authentication` и ничего на ней не отвечает, поэтому хост отменяет HTTP-входы и ошибки сертификатов; ответить на них может расширение, которое забирает `page-authentication`.',
    Options: 'Параметры',
    "`load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`load` перечисляет источники, которые загружаются в приложении, например `['https://login.example.com']`.",
    Platforms: 'Платформы',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows и Android.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `without: ['page-navigation']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роли `page-authentication` и `page-navigation`. Расширение с `replaces: 'page-authentication'` забирает только эту роль, а это расширение сохраняет остальное; `without: ['page-navigation']` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена — [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'Хуки, на которые отвечает замена, описаны в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests).',
};
