// The app-store extension's page, its README (extensions/app-store/README.md), in Indonesian, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Mengunggah aplikasi iOS atau macOS ke App Store Connect, untuk TestFlight dan App Review.',
    npm: 'npm',
    Source: 'Kode sumber',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ekstensi ini disertakan bersama `@crossbind/core-app-host`: tidak ada yang perlu diinstal atau dicantumkan.',
    Use: 'Penggunaan',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'Unggahan mengirim aplikasi iOS, lalu aplikasi macOS; `-p` hanya mengirim salah satunya, dan `crossbind app upload -p ios` tanpa nama toko diarahkan ke ekstensi ini. `crossbind app store` mencantumkan hal-hal yang hanya dapat diatur di situs Apple, dan `crossbind app store app-store --send` hanya mengirim listingan di `store/app-store`, tanpa build, ke versi dengan nomor dari `package.json`, melalui kunci API App Store Connect.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** unggahan membangun aplikasi dengan nomor build berikutnya, mengarsipkannya, lalu mengunggahnya ke App Store Connect, dan TestFlight di sana memberikannya kepada para penguji.',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** unggahan membangun aplikasi di dalam App Sandbox, tanpa pembaru (updater) dan untuk macOS 13 atau yang lebih baru, lalu Xcode mengekspornya ke entri aplikasi iOS, sebagai pembelian universal. Akun Xcode atau kunci Admin menandatangani aplikasi beserta paket (package) penginstalnya di cloud, sehingga Anda tidak perlu membuat sertifikat secara manual.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'Rilis menyerahkan versi tersebut ke App Review, tanpa build, bersama build terbaru versi itu yang dimiliki penguji TestFlight dan listingan di `store/app-store`: cuplikan layar `APP_DESKTOP` disertakan pada versi macOS, sisanya pada versi iOS. `--rollout` merilis apa yang disetujui App Review secara bertahap selama 7 hari.',
    Platforms: 'Platform',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Aplikasi iOS, yang dibangun di Mac dengan Xcode, dan aplikasi macOS, yang dibangun dan diunggah di macOS.',
    'Replace or leave out': 'Mengganti atau mengecualikan',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Ekstensi bernama `app-store` yang menyediakan penerbit menggantikan ekstensi ini, dan `app: { without: ['app-store'] }` di `crossbind.config.js` mengecualikannya. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) menjelaskan apa yang disediakan sebuah penerbit.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) menjelaskan apa yang diperlukannya sebelum build dan cara ekstensi ini meminta yang belum ada, dan bagian [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) di dalamnya menjelaskan apa yang diubah oleh App Sandbox.',
};
