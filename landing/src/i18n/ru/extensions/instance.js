// The instance extension's page, its README (extensions/instance/README.md), in Russian, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Оставляет десктопное приложение в одном экземпляре и передаёт последующие запуски уже работающему.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Оно поставляется с `@crossbind/extension-app`, который включает его в каждое приложение. Приложение, задающее его опции, устанавливает его и добавляет в список вместе с ними в `crossbind.config.js`:',
    Use: 'Использование',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Последующий запуск выводит окно работающего приложения на передний план и передаёт ему свои аргументы.',
    Options: 'Параметры',
    '`single: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `single: false` turns that off.':
        '`single: true` оставляет приложение в одном экземпляре. На Windows и Linux приложение со схемами URL или типами файлов получает это само, потому что там ссылка или файл запускают приложение заново; `single: false` это отключает.',
    Platforms: 'Платформы',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux и Windows. Телефон сам держит каждое приложение в одном экземпляре.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `without: ['instance']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `instance`. Расширение с `replaces: 'instance'` забирает её; `without: ['instance']` в `crossbind.config.js` исключает его. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        'Как передаётся запуск, описано в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance).',
};
