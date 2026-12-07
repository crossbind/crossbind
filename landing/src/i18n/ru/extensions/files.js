// The files extension's page, its README (extensions/files/README.md), in Russian, keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': 'Файлы, с которыми система открывает приложение.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/extension-app`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    Options: 'Параметры',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` перечисляет типы файлов, которые открывает приложение, например `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. Страница получает те, которые не забирает тип ни одного расширения. Это расширение есть у приложения, только если перечислен хотя бы один тип.",
    Platforms: 'Платформы',
    'macOS, Linux, Windows, iOS and Android.': 'macOS, Linux, Windows, iOS и Android.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `files`. Расширение с `replaces: 'files'` забирает её; `without: ['files']` в `crossbind.config.js` исключает его. Если исключить его при заданном `app({ fileTypes })`, сборка остановится. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        'Правила каждой платформы описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files).',
};
