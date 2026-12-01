// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Turkish, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        "Bir sayfanın alert, confirm ve prompt'u, sistemin diyalogları olarak.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    'What it does': 'Ne yapar',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        'Sayfanın `alert()`, `confirm()` ve `prompt()` çağrıları sistemin kendi diyalogları olarak, uygulamanın adıyla, bir uzantının sunduğu kaynaktan (origin) gelen bir sayfa içinse o kaynağın etiketiyle görünür; sayfa da tarayıcıdaki gibi yanıtlarını bekler.',
    Platforms: 'Platformlar',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows ve Android.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-dialogs` rolünü üstlenir. `replaces: 'page-dialogs'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `app: { without: ['page-dialogs'] }` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        "Bir yerine geçenin yanıt verdiği hook'lar [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) içinde.",
};
