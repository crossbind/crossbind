// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Russian, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Загружает страницы приложения и перечисленные им источники, а другие ссылки, по которым переходит пользователь, открывает в браузере.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    'What it does': 'Что оно делает',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'Загружаются собственные страницы приложения, а также страницы источников, перечисленных в `app.navigation.load`. Ссылка на другой источник, по которой переходит пользователь, открывается в браузере по умолчанию; любая другая навигация ничего не загружает. Оно также выполняет роль `page-authentication` и ничего на ней не отвечает, поэтому хост отменяет HTTP-входы и ошибки сертификатов; ответить на них может расширение, которое забирает `page-authentication`.',
    Options: 'Параметры',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`app.navigation.load` перечисляет источники, которые загружаются в приложении, например `['https://login.example.com']`.",
    Platforms: 'Платформы',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows и Android.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роли `page-authentication` и `page-navigation`. Расширение с `replaces: 'page-authentication'` забирает только эту роль, а остальные остаются у этого; `app: { without: ['page-navigation'] }` в `crossbind.config.js` исключает его. Если исключить его при заданном `app.navigation`, сборка остановится. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'Хуки, на которые отвечает замена, описаны в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests).',
};
