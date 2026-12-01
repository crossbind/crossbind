// The app-store extension's page, its README (extensions/app-store/README.md), in Turkish, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        "Bir iOS ya da macOS uygulamasını TestFlight ve App Review için App Store Connect'e yükler.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        "Bir yükleme önce iOS uygulamasını, sonra macOS uygulamasını gönderir; `-p` yalnızca birini gönderir, mağaza adı verilmeyen `crossbind app upload -p ios` de buraya gelir. `crossbind app store` yalnızca Apple'ın sitelerinin kabul ettiklerini listeler; `crossbind app store app-store --send` ise derleme yapmadan, yalnızca `store/app-store` içindeki mağaza sayfasını App Store Connect API anahtarıyla `package.json` numarasındaki sürüme gönderir.",
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        "**iOS:** yükleme uygulamayı bir sonraki derleme numarasıyla derler, arşivler ve App Store Connect'e yükler; oradaki TestFlight da onu test kullanıcılarına verir.",
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        "**macOS:** yükleme uygulamayı App Sandbox içinde, güncelleyicisi olmadan ve macOS 13 ya da sonrası için derler; Xcode da onu evrensel satın alma (universal purchase) olarak iOS uygulamasının kaydına aktarır. Uygulamayı ve yükleyici paketini Xcode'un hesabı ya da bir Admin anahtarı bulutta imzalar; böylece elle sertifika oluşturmazsınız.",
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        "Bir yayın, derleme yapmadan sürümü App Review'a verir; yanında TestFlight test kullanıcılarındaki en yeni derlemesi ve `store/app-store` içindeki mağaza sayfası olur: `APP_DESKTOP` ekran görüntüleri macOS sürümüyle, diğerleri iOS sürümüyle gider. `--rollout`, App Review'un onayladığını 7 gün içinde aşamalı olarak yayınlar.",
    Platforms: 'Platformlar',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        "Bir Mac'te Xcode ile derlenen bir iOS uygulaması ve macOS'ta derlenip yüklenen bir macOS uygulaması.",
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Yayıncısı (publisher) olan `app-store` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `app: { without: ['app-store'] }` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) anlatır.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        "Derlemeden önce neye ihtiyaç duyduğu ve eksik olanı nasıl sorduğu [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) içinde; App Sandbox'ın neyi değiştirdiği de oradaki [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) bölümünde.",
};
