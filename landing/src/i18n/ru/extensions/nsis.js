// The nsis extension's page, its README (extensions/nsis/README.md), in Russian, keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.':
        'Программа установки для Windows, из которой приложение на Windows обновляется само.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/extension-app`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app that lists `updater()` updates itself from it.":
        'Сборка для Windows записывает рядом со своей папкой `-setup.exe` с именем приложения. Он устанавливает приложение для текущего пользователя с ярлыком в меню «Пуск», его URL-схемами и типами файлов и программой удаления; «Параметры» показывают приложение с `author` из `package.json` в качестве издателя. Если в окружении есть ключ подписи, программа установки и программа удаления подписываются. Приложение для Windows, у которого в списке есть `updater()`, обновляется из него.',
    Platforms: 'Платформы',
    'Windows.': 'Windows.',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        'Оно несёт лицензию NSIS 3.11 (zlib и MIT для его плагина System), заглушку и плагины которого содержит программа установки, в `third_party/nsis/`; происхождение\u00a0— в его README.',
    'Replace or leave out': 'Заменить или исключить',
    "An extension named `nsis` with an installer takes its place, and `without: ['nsis']` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Его место занимает расширение с именем `nsis` со своим установщиком, а `without: ['nsis']` в `crossbind.config.js` исключает его. Что такое расширение даёт, сказано в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers).",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "Все установщики описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers), а `app({ installers })` называет те, которые запускает сборка, например `['dmg']`.",
};
