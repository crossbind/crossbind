// The google-play extension's page, its README (extensions/google-play/README.md), in Russian, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Отправляет бандл Android на тестовый трек Google Play, выпускает то, что есть у тестировщиков, в продакшен\u00a0— с долей поэтапного развёртывания\u00a0— и отправляет одну лишь страницу приложения в магазине.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'Загрузка собирает приложение для Android со следующим versionCode, который принимает Google Play, и выкладывает его бандл тестировщикам тестового трека: `internal`, если `--track` не называет другой. `crossbind app upload -p android` без названия магазина использует его. Выпуск переносит самый новый релиз тестовых треков на трек продакшена без сборки, а `--rollout` сначала отдаёт его проценту пользователей. Страница в магазине из `store/google-play`\u00a0— её тексты, изображения и настройки\u00a0— отправляется вместе с выпуском или отдельно через `crossbind app store google-play --send`; загрузка отправляет примечания к релизу.',
    Platforms: 'Платформы',
    'An Android app.': 'Приложение для Android.',
    'Replace or leave out': 'Заменить или исключить',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Его место занимает расширение с именем `google-play` со своим публикатором, а `app: { without: ['google-play'] }` в `crossbind.config.js` исключает его. Что такое расширение даёт, сказано в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        'Что нужно до сборки и как оно запрашивает недостающее, описано в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play).',
};
