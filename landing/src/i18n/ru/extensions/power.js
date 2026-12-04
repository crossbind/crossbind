// The power extension's page, its README (extensions/power/README.md), in Russian, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Сообщает десктопной странице, когда система засыпает и просыпается.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    Platforms: 'Платформы',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux и Windows, с момента открытия первого окна приложения.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `power`. Расширение с `replaces: 'power'` забирает её; `app: { without: ['power'] }` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        'Остальные события приложения описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks).',
};
