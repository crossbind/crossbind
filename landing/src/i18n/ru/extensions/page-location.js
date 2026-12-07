// The page-location extension's page, its README (extensions/page-location/README.md), in Russian, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        'navigator.geolocation на macOS, которого нет в WKWebView.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/extension-app`: устанавливать и перечислять ничего не нужно.',
    'What it does': 'Что оно делает',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        'Страница на macOS получает `navigator.geolocation`, которого ей не даёт WKWebView, когда `app({ permissions })` перечисляет местоположение. Сначала система спрашивает пользователя.',
    Options: 'Параметры',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "Его включает `app({ permissions: { location } })` с причиной, которую показывает система, например `{ location: 'To show where you are' }`.",
    Platforms: 'Платформы',
    'macOS alone.': 'Только macOS.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `page-location`. Расширение с `replaces: 'page-location'` забирает её; `without: ['page-location']` в `crossbind.config.js` исключает его. Если исключить его при заданном `app({ permissions: { location } })`, сборка остановится. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'Хуки, на которые отвечает замена, описаны в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests).',
};
