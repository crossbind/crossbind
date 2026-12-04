// The dmg extension's page, its README (extensions/dmg/README.md), in Russian, keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'Образ диска macOS, который заодно нотаризует Apple.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'Сборка для macOS записывает рядом с приложением `.dmg`, названный по его имени: окно с приложением и ссылкой на «Программы», куда пользователь его перетаскивает. С Developer ID и ключом App Store Connect нотаризации у Apple подлежит именно образ диска.',
    Platforms: 'Платформы',
    'macOS.': 'macOS.',
    'Replace or leave out': 'Заменить или исключить',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Его место занимает расширение с именем `dmg` со своим установщиком, а `app: { without: ['dmg'] }` в `crossbind.config.js` исключает его. Что такое расширение даёт, сказано в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers).",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "Все установщики описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers), а `app.installers` называет те, которые запускает сборка, например `['dmg']`.",
};
