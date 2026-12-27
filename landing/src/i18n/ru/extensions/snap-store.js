// The snap-store extension's page, its README (extensions/snap-store/README.md), in Russian, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'Отправляет snap-пакеты приложения для Linux в тестовый канал Snap Store, выпускает для всех то, что есть у тестировщиков, и отправляет страницу приложения.',
    npm: 'npm',
    Source: 'Исходный код',
    Install: 'Установка',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'Эта команда устанавливает оба менеджером пакетов приложения и добавляет их в список в `crossbind.config.js` приложения:',
    Use: 'Использование',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        'Загрузка собирает snap для каждой архитектуры и помещает его в тестовый канал: `edge`, если `--channel` не называет `beta` или `candidate`. Выпуск без сборки помещает в `stable` самые новые snap-пакеты тестовых каналов, а `--rollout` сначала отдаёт их проценту устройств. Страница из `store/snap-store` отправляется вместе с выпуском или отдельно через `crossbind store snap-store --send`.',
    Platforms: 'Платформы',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.':
        'Приложение для Linux, которое упаковывает [`snap()`](/extensions/snap/).',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        'Что ему нужно, как оно выполняет вход и какие файлы есть у страницы, описано в [руководстве](/guide/snap-store/).',
};
