// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Russian, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.':
        'Что может использовать страница, например камеру и микрофон.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/extension-app`: устанавливать и перечислять ничего не нужно.',
    'What it does': 'Что оно делает',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'Страница получает устройства, перечисленные в `app({ permissions })`, например камеру и микрофон, и текст буфера обмена по жесту пользователя\u00a0— и больше ничего, поэтому webview сам никогда ничего не спрашивает у пользователя приложения. Система всё равно спрашивает о каждом устройстве.',
    Options: 'Параметры',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` перечисляет каждое устройство с причиной, которую показывает система, например `{ camera: 'To scan barcodes' }`.",
    Platforms: 'Платформы',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows и Android.',
    'Replace or leave out': 'Заменить или исключить',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Оно выполняет роль `page-permissions`. Расширение с `replaces: 'page-permissions'` забирает её; `without: ['page-permissions']` в `crossbind.config.js` исключает его. Если исключить его при заданном `app({ permissions })`, сборка остановится. Как это сделать, показывает [руководство](/guide/extensions/#replace), а что отвечает замена\u00a0— [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions).",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        'Хуки, на которые отвечает замена, описаны в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests).',
};
