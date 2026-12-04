// The github extension's page, its README (extensions/github/README.md), in Russian, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        'Выкладывает установщики и обновление десктопного приложения в релиз GitHub.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        'Загрузка собирает десктопное приложение и выкладывает его установщики, а с `app.updater`\u00a0— и его обновление с манифестом обновления, в черновик релиза GitHub для версии из `package.json`. Выпуск публикует черновик без сборки.',
    Platforms: 'Платформы',
    'macOS, Linux and Windows apps.': 'Приложения для macOS, Linux и Windows.',
    'Replace or leave out': 'Заменить или исключить',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Его место занимает расширение с именем `github` со своим публикатором, а `app: { without: ['github'] }` в `crossbind.config.js` исключает его. Что такое расширение даёт, сказано в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        'Какой токен оно принимает и на какой адрес указывает `app.updater.url`, описано в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases).',
};
