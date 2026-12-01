// The updater extension's page, its README (extensions/updater/README.md), in Turkish, keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.":
        'Bir masaüstü uygulamasının kendi güncellemeleri; her biri Ed25519 imzasıyla denetlenir.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install`, `updater.check` fonksiyonunun bulduğu sürümü indirir, imzası doğrulanınca kurar, sonra uygulamayı kapatıp yenisini açar.',
    Options: 'Seçenekler',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        "`app.updater` onu açar: `{ url, publicKey }`, yani bir güncellemenin listelendiği manifest'in adresi ve onu denetleyen Ed25519 açık anahtarı. `npx crossbind app key updater` anahtar çiftini oluşturur; özel anahtar `CROSSBIND_UPDATER_PRIVATE_KEY` içindeyken yapılan bir derleme, her platformun güncellemesini ve imzalı manifest'ini uygulamanın yanına yazar.",
    Platforms: 'Platformlar',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS, Linux ve Windows. Bir Linux uygulaması kendini `tar-gz` uzantısının ürettiğinden, bir Windows uygulaması da `nsis` uzantısının ürettiğinden günceller. Bir iOS ya da Android uygulaması mağazası üzerinden, MSIX paketinden kurulan bir Windows uygulaması da Windows üzerinden güncellenir: orada `updater.check()` reddedilir.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`updater` rolünü üstlenir. `replaces: 'updater'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `app: { without: ['updater'] }` onu dışarıda bırakır. Güncellemesi de onunla birlikte gider. `app.updater` ayarlıyken onu dışarıda bırakmak derlemeyi durdurur. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        'Manifest ve onun nereye konacağı [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) içinde.',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        "Bir güncellemeyi Ed25519 ve SHA-512'siyle denetleyen Monocypher 4.0.3'ü (BSD-2-Clause ya da CC0-1.0) `native/monocypher/` içinde taşır; kökeni oradaki README'de.",
};
