// The clipboard extension's page, its README (extensions/clipboard/README.md), in Turkish, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        "Sistem panosundaki metin; macOS, iOS, Android, Windows ve Linux'ta bir uygulamanın sayfasından okunur ve yazılır. Sayfada web'in `navigator.clipboard` API'si de vardır, ama o yalnızca kullanıcının bir hareketiyle okur; bu uzantı ise sistemin bir uygulamaya izin verdiği her an okur ve yazar.",
    npm: 'npm',
    Source: 'Kaynak',
    Install: 'Kurulum',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'Bu, onu uygulamanın paket yöneticisiyle kurar ve uygulamanın `crossbind.config.js` dosyasında listeler; host da onun native kodunu içine derler:',
    Use: 'Kullanım',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        "Bir uzantının sunduğu bir kaynaktan (origin) gelen `project` rolündeki bir sayfa panoya her platformda yazar, ama onu yalnızca her okumayı kullanıcısına bildiren iOS ve Android'de okur: başka yerlerde host bu okumayı reddeder, tıpkı sayfanın rolünü adlandırmayan her fonksiyonu bir sayfaya reddettiği gibi (bkz. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).",
    Platforms: 'Platformlar',
    'iOS asks its user before an app reads what another app copied.':
        'iOS, bir uygulama başka bir uygulamanın kopyaladığını okumadan önce kullanıcısına sorar.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        "Android panoyu yalnızca öndeki uygulamanın okumasına izin verir ve Android 13'ten itibaren bir uygulama okuduğunda kullanıcısına bildirir.",
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows, panoyu tutan başka bir uygulamayı kısa bir süre bekler, sonra reddeder.',
};
