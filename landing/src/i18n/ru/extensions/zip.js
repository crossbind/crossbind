// The zip extension's page, its README (extensions/zip/README.md), in Russian, keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.':
        'Zip для Windows\u00a0— для тех, кто не берёт программу установки.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Сборка для Windows записывает рядом с папкой приложения `.zip` с подписанным приложением. Он ничего не регистрирует в системе.',
    Platforms: 'Платформы',
    'Windows, x64 and arm64.': 'Windows, x64 и arm64.',
    'Replace or leave out': 'Заменить или исключить',
    "An extension named `zip` with an installer takes its place, and `app: { without: ['zip'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Его место занимает расширение с именем `zip` со своим установщиком, а `app: { without: ['zip'] }` в `crossbind.config.js` исключает его. Что такое расширение даёт, сказано в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers).",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "Все установщики описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers), а `app.installers` называет те, которые запускает сборка, например `['dmg']`.",
};
