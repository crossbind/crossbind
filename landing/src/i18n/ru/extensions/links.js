// The links extension's page, its README (extensions/links/README.md), in Russian, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.':
        'Схемы URL и, на телефоне, https-ссылки ваших сайтов.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/extension-app`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'Если сначала подписаться, а потом спросить, ни одна ссылка не потеряется, в том числе та, с которой приложение было запущено.',
    Options: 'Параметры',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` называет схемы, ссылки которых открывают приложение, например `['myapp']`, а на iOS и Android `app({ links })`\u00a0— https-ссылки ваших сайтов, например `['example.com/invite']`. Это расширение есть у приложения, только если задан один из них.",
    Platforms: 'Платформы',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'Схемы URL на macOS, Linux, Windows, iOS и Android; https-ссылки на iOS и Android.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `links`. Расширение с `replaces: 'links'` забирает её; `without: ['links']` в `crossbind.config.js` исключает его. Если исключить его при заданном `app({ urlSchemes })` или `app({ links })`, сборка остановится. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        'Правила для каждого описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links).',
};
