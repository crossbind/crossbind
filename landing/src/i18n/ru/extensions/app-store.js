// The app-store extension's page, its README (extensions/app-store/README.md), in Russian, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Загружает приложение для iOS или macOS в App Store Connect для TestFlight и App Review.',
    npm: 'npm',
    Source: 'Исходный код',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Оно поставляется с `@crossbind/core-app-host`: устанавливать и перечислять ничего не нужно.',
    Use: 'Использование',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'Загрузка отправляет приложение для iOS, а затем для macOS; `-p` отправляет только одно, а `crossbind app upload -p ios` без названия магазина приходит сюда. `crossbind app store` перечисляет то, что принимают только сайты Apple, а `crossbind app store app-store --send` отправляет одну лишь страницу в магазине из `store/app-store`, без сборки, в версию с номером из `package.json` через ключ App Store Connect API.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** загрузка собирает приложение со следующим номером сборки, архивирует его и загружает в App Store Connect, где TestFlight передаёт его тестировщикам.',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** загрузка собирает приложение в App Sandbox, без его updater и для macOS 13 или новее, а Xcode экспортирует его в запись приложения для iOS как универсальную покупку. Учётная запись Xcode или ключ с ролью Admin подписывает приложение и его установочный пакет в облаке, поэтому сертификат вручную создавать не нужно.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'Выпуск передаёт версию в App Review без сборки\u00a0— с самой новой её сборкой, которая есть у тестировщиков TestFlight, и страницей в магазине из `store/app-store`: её скриншоты `APP_DESKTOP` идут с версией для macOS, остальные\u00a0— с версией для iOS. `--rollout` выпускает то, что одобрил App Review, поэтапно в течение 7 дней.',
    Platforms: 'Платформы',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Приложение для iOS, собранное на Mac с Xcode, и приложение для macOS, собранное и загруженное на macOS.',
    'Replace or leave out': 'Заменить или исключить',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Его место занимает расширение с именем `app-store` со своим публикатором, а `app: { without: ['app-store'] }` в `crossbind.config.js` исключает его. Что такое расширение даёт, сказано в [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers).",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        'Что нужно до сборки и как оно запрашивает недостающее, описано в [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect), а что меняет App Sandbox\u00a0— в его разделе [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store).',
};
