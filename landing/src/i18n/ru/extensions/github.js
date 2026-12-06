// The github extension's page, its README (extensions/github/README.md), in Russian, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Выкладывает установщики и обновление десктопного приложения в релиз GitHub.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Эта команда устанавливает его менеджером пакетов приложения и добавляет в список в `crossbind.config.js` приложения:',
    Use: 'Использование',
    "An upload builds the desktop app and puts its installers, and with `updater()` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'Загрузка собирает десктопное приложение и выкладывает его установщики, а с `updater()`\u00a0— и его обновление с манифестом обновления, в черновик релиза GitHub для версии из `package.json`. Выпуск публикует черновик без сборки.',
    Platforms: 'Платформы',
    'macOS, Linux and Windows apps.': 'Приложения для macOS, Linux и Windows.',
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address updater's `url` points at.":
        'Какой токен ему нужен и на какой адрес указывает `url` модуля обновления, сказано в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases).',
};
