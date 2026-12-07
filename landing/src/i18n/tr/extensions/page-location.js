// The page-location extension's page, its README (extensions/page-location/README.md), in Turkish, keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.':
        "macOS'ta, WKWebView'in dışarıda bıraktığı navigator.geolocation.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    'What it does': 'Ne yapar',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        "`app({ permissions })` konumu listelediğinde bir macOS sayfası, WKWebView'in ona vermediği `navigator.geolocation` API'sini alır. Sistem önce kullanıcısına sorar.",
    Options: 'Seçenekler',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` onu sistemin göstereceği gerekçeyle açar, örneğin `{ location: 'To show where you are' }`.",
    Platforms: 'Platformlar',
    'macOS alone.': 'Yalnızca macOS.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-location` rolünü üstlenir. `replaces: 'page-location'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `without: ['page-location']` onu dışarıda bırakır. `app({ permissions: { location } })` ayarlıyken onu dışarıda bırakmak derlemeyi durdurur. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        "Bir yerine geçenin yanıt verdiği hook'lar [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) içinde.",
};
