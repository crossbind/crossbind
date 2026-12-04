// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Russian, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        'alert, confirm и prompt страницы в виде системных диалогов.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    'What it does': 'Что оно делает',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        '`alert()`, `confirm()` и `prompt()` страницы показываются как собственные диалоги системы\u00a0— под именем приложения, а для страницы из источника, который обслуживает расширение,\u00a0— под меткой этого источника, и страница ждёт их ответа, как в браузере.',
    Platforms: 'Платформы',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows и Android.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `page-dialogs`. Расширение с `replaces: 'page-dialogs'` забирает её; `app: { without: ['page-dialogs'] }` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'Хуки, на которые отвечает замена, описаны в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests).',
};
