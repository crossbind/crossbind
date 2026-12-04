// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Russian, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'Быстрые действия значка приложения на телефоне.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    Options: 'Параметры',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` перечисляет быстрые действия значка приложения, например `[{ type: 'new-note', title: 'New note' }]`. Это расширение есть у приложения, только если перечислено хотя бы одно.",
    Platforms: 'Платформы',
    'iOS and Android.': 'iOS и Android.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `shortcuts`. Расширение с `replaces: 'shortcuts'` забирает её; `app: { without: ['shortcuts'] }` в `crossbind.config.js` исключает его. Если исключить его при заданном `app.shortcutItems`, сборка остановится. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        'Что принимает пункт, описано в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions).',
};
