// The msix extension's page, its README (extensions/msix/README.md), in Turkish, keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Bir Windows uygulamasının MSIX paketi: ya onu imzalayan, barındıran ve güncelleyen Microsoft Store için ya da uygulamanın anahtarıyla imzalanıp elden dağıtılmak için.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        'Store için `crossbind.config.js` içindeki `app.windows.msix`, uygulamanın adı bir "MSIX or PWA app" olarak ayrıldıktan sonra Partner Center\'ın Product identity sayfasının gösterdiği kimliği verir:',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        'Ardından bir Windows derlemesi, uygulamanın klasörünün yanına uygulamanın ve mimarisinin adını taşıyan imzasız bir `.msix` yazar; Partner Center onu alır, Store da imzalar.',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        'Bunun yerine elden dağıtılacak bir paket, yani `app.installers` içinde `msix` olup `app.windows.msix` olmadığında, uygulamanın kimliğini ad olarak, yayıncısını da uygulamanın imzalama anahtarının sertifikasından (`CROSSBIND_WINDOWS_SIGNING_*`) alır; paketi de bu anahtar imzalar. Windows onu o sertifikaya güvenilen yerlerde kurar.',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        'Sürüm `package.json` dosyasınınkidir, örneğin `1.2.3.0`. `1.2.3-beta.1` gibi bir ön sürüm derlemeyi durdurur, çünkü Store onu yayından ayırt edemez.',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        'Logolar `app.icon` değerinden, URL şemaları ve dosya türleri de `app.urlSchemes` ve `app.fileTypes` değerlerinden gelir. Uygulama, programının adıyla bir takma ad olarak da açılır.',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        'Paketinden kurulan bir uygulama kendini güncellemez: orada `updater.check()` reddedilir; onu Store ya da daha yeni bir paket günceller.',
    Platforms: 'Platformlar',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 ve sonrası, x64 ve arm64.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "Yükleyicisi olan `msix` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `app: { without: ['msix'] }` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) anlatır.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        'Tüm yükleyiciler [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) içinde.',
};
