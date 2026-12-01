// The github extension's page, its README (extensions/github/README.md), in Turkish, keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.":
        "Bir masaüstü uygulamasının yükleyicilerini ve güncellemesini bir GitHub release'ine koyar.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        "Bir yükleme masaüstü uygulamasını derler ve yükleyicilerini, `app.updater` ile de güncellemesini ve güncellemenin manifest'ini, `package.json` dosyasının verdiği sürümün taslak GitHub release'ine koyar. Bir yayın, derleme yapmadan taslağı yayımlar.",
    Platforms: 'Platformlar',
    'macOS, Linux and Windows apps.': 'macOS, Linux ve Windows uygulamaları.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Yayıncısı (publisher) olan `github` adlı bir uzantı onun yerini alır; `crossbind.config.js` içindeki `app: { without: ['github'] }` ise onu dışarıda bırakır. Böyle bir uzantının ne verdiğini [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) anlatır.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        'Aldığı belirteç ve `app.updater.url` değerinin gösterdiği adres [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) içinde.',
};
