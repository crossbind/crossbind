// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Russian, keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.':
        'Архив для Linux, из которого приложение на Linux обновляется само.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Сборка для Linux записывает рядом с папкой приложения `.tar.gz`, названный по имени приложения: само приложение, которое распаковывается в любое место, куда пользователь может писать, и ничего не регистрирует. Приложение на Linux с `app.updater` обновляется из него само.',
    Platforms: 'Платформы',
    'Linux, x64 and arm64.': 'Linux, x64 и arm64.',
    'Replace or leave out': 'Заменить или исключить',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Его место занимает расширение с именем `tar-gz` со своим установщиком, а `app: { without: ['tar-gz'] }` в `crossbind.config.js` исключает его. Что такое расширение даёт, сказано в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers).",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "Все установщики описаны в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers), а `app.installers` называет те, которые запускает сборка, например `['dmg']`.",
};
