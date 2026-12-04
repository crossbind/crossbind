// The page-drops extension's page, its README (extensions/page-drops/README.md), in Russian, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'Пути файлов, перетащенных на десктопную страницу,\u00a0— веб-страница их никогда не получает.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    'What it does': 'Что оно делает',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'Когда пользователь перетаскивает файлы на десктопную страницу, страница получает событие `drop`, `{ paths, x, y }`: их абсолютные пути, которых веб-страница никогда не получает, и место, куда их бросили. Собственное событие `drop` страницы по-прежнему срабатывает со своими `File`.',
    Platforms: 'Платформы',
    'macOS, Linux and Windows.': 'macOS, Linux и Windows.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `app: { without: ['page-drops'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `page-drops`. Расширение с `replaces: 'page-drops'` забирает её; `app: { without: ['page-drops'] }` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'Хуки, на которые отвечает замена, описаны в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests).',
};
