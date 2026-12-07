// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Turkish, keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.':
        'Bir sayfanın neleri kullanabileceği; örneğin kamera ve mikrofon.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    'What it does': 'Ne yapar',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        'Sayfa, `app({ permissions })` değerinin listelediği aygıtları, örneğin kamerayı ve mikrofonu, bir kullanıcı hareketiyle de panodaki metni alır, başka hiçbir şey almaz; böylece webview uygulamanın kullanıcısına kendisi hiçbir şey sormaz. Sistem yine de her aygıt için sorar.',
    Options: 'Seçenekler',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` her aygıtı sistemin göstereceği gerekçeyle listeler, örneğin `{ camera: 'To scan barcodes' }`.",
    Platforms: 'Platformlar',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows ve Android.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-permissions` rolünü üstlenir. `replaces: 'page-permissions'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `without: ['page-permissions']` onu dışarıda bırakır. `app({ permissions })` ayarlıyken onu dışarıda bırakmak derlemeyi durdurur. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        "Bir yerine geçenin yanıt verdiği hook'lar [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) içinde.",
};
