// The google-play extension's page, its README (extensions/google-play/README.md), in Russian, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Отправляет бандл Android в трек тестирования Google Play, выпускает то, что есть у тестировщиков, в рабочий трек\u00a0— с долей поэтапного развёртывания\u00a0— и отправляет одну лишь страницу приложения в магазине.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Эта команда устанавливает его менеджером пакетов приложения и добавляет в список в `crossbind.config.js` приложения:',
    Use: 'Использование',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. Add `-p android` unless `platforms` in `crossbind.config.js` names `android`. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind store google-play --send`; an upload sends the release's notes.":
        'Загрузка собирает приложение для Android со следующим versionCode, который принимает Google Play, и выкладывает его бандл тестировщикам трека тестирования: `internal`, если `--track` не называет другой. Добавьте `-p android`, если в `platforms` в `crossbind.config.js` не указана `android`. Выпуск переносит самый новый релиз треков тестирования в рабочий трек без сборки, а `--rollout` сначала отдаёт его проценту пользователей. Страница в магазине из `store/google-play`\u00a0— её тексты, изображения и настройки\u00a0— отправляется вместе с выпуском или отдельно через `crossbind store google-play --send`; загрузка отправляет примечания к релизу.',
    Platforms: 'Платформы',
    'An Android app.': 'Приложение для Android.',
    '[The guide](/guide/google-play/) has what it needs before the build, and how it asks for what is missing.':
        'Что нужно до сборки и как оно запрашивает недостающее, описано в [руководстве](/guide/google-play/).',
};
