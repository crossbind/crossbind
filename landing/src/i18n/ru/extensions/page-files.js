// The page-files extension's page, its README (extensions/page-files/README.md), in Russian, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'Системный выбор файлов для поля выбора файла на странице, на macOS и Android.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    'What it does': 'Что оно делает',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'Поле выбора файла на странице открывает системный выбор файлов с типами и множественным выбором, которые запрашивает поле. Выбор закрывается, если страница уходит раньше, чем пользователь выберет: её заменяет другая страница, завершается её источник или закрывается её окно.',
    Platforms: 'Платформы',
    'macOS and Android; the other webviews show their own picker.':
        'macOS и Android; остальные webview показывают собственный выбор файлов.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `page-files`. Расширение с `replaces: 'page-files'` забирает её; `app: { without: ['page-files'] }` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'Хуки, на которые отвечает замена, описаны в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests).',
};
