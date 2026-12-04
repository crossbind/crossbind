// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Russian, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        'Куда попадают загрузки страницы: с вопросом на macOS, iOS и Android и в папку «Загрузки» на Linux.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    'What it does': 'Что оно делает',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        'Загрузка, которую начинает страница, например ссылкой с атрибутом `download`, спрашивает, куда сохранить: в панели сохранения на macOS, в системном окне экспорта на iOS и в выборе места сохранения на Android. На Linux она попадает в папку «Загрузки» пользователя.',
    Platforms: 'Платформы',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS, iOS, Android и Linux; на Windows WebView2 показывает собственные загрузки.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `page-downloads`. Расширение с `replaces: 'page-downloads'` забирает её; `app: { without: ['page-downloads'] }` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'Хуки, на которые отвечает замена, описаны в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests).',
};
