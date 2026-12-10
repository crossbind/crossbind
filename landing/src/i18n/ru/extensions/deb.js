// The deb extension's page, its README (extensions/deb/README.md), in Russian, keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.':
        'Пакет Debian для Linux, зависимости которого приносят WebKitGTK.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/extension-app`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Сборка для Linux записывает рядом с папкой приложения `.deb`, названный по имени приложения. Его зависимости приносят WebKitGTK и GTK, на которых работает приложение, и всё, что перечисляют его расширения.',
    Platforms: 'Платформы',
    'Linux, x64 and arm64.': 'Linux, x64 и arm64.',
    'Replace or leave out': 'Заменить или исключить',
    "An extension named `deb` with an installer takes its place, and `without: ['deb']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Его место занимает расширение с именем `deb` со своим установщиком, а `without: ['deb']` в `crossbind.config.js` исключает его. Что такое расширение даёт, сказано в [справочнике](/reference/extension-api/publishers/#installers).",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "Все установщики описаны в [справочнике](/reference/app/installers/#installers), а `app({ installers })` называет те, которые запускает сборка, например `['dmg']`.",
};
