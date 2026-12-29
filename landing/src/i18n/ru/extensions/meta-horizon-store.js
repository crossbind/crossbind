// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Russian, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Отправляет приложение для Android в тестовый канал Meta Horizon Store и выпускает для всех то, что есть у тестировщиков.',
    npm: 'npm',
    Source: 'Исходный код',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Эта команда устанавливает его менеджером пакетов приложения и добавляет в список в `crossbind.config.js` приложения:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId`\u00a0— это App ID, который панель Meta показывает в разделе Development › API. `ageGroup`\u00a0— это `TEENS_AND_ADULTS`, `MIXED_AGES` или `CHILDREN`.',
    Use: 'Использование',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'Загрузка собирает APK, подписывает его ключом выпуска приложения и помещает в тестовый канал: `alpha`, если `--channel` не называет другой. Текст из `store/meta-horizon-store/release_notes.txt` отправляется вместе с ним как примечания к выпуску. Выпуск без сборки копирует в магазин самую новую сборку из тестовых каналов. Пригласите в тестовый канал в панели и свою учётную запись: Meta показывает его сборки только участникам, а выпуск должен их видеть.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        'Новое приложение поступает на проверку Meta, когда вы нажимаете Submit for Review в панели. После одобрения Meta выпуск сразу выходит для всех. Страница приложения, её изображения и поэтапный выпуск настраиваются только в панели. [Руководство](/guide/meta-horizon-store/) проводит через всё это, от подтверждения организации до проверки.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Загрузка запускает [`ovr-platform-util` от Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/) из PATH или из места, которое указывает `crossbind config set OVR_PLATFORM_UTIL`. В терминале она запрашивает токен вашей учётной записи, который панель создаёт в разделе Account › Account settings, и хранит его в системной связке ключей. В CI задаётся `CROSSBIND_META_HORIZON_STORE_TOKEN`. Программа Meta принимает токен в командной строке, где другие пользователи компьютера могут видеть его, пока она работает.',
    Platforms: 'Платформы',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        'Приложение для Android: в окне с [`quest()`](/extensions/quest/) или с VR-сценой.',
};
