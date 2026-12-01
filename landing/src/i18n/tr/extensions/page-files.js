// The page-files extension's page, its README (extensions/page-files/README.md), in Turkish, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        "macOS ve Android'de, sayfanın dosya girdisi için sistemin dosya seçicisi.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    'What it does': 'Ne yapar',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'Bir sayfanın dosya girdisi, girdinin istediği türler ve çoklu seçimle sistemin dosya seçicisini açar. Kullanıcı seçim yapmadan sayfası giderse seçici kapanır: başka bir sayfa onun yerini aldığında, kaynağı (origin) sona erdiğinde ya da penceresi kapandığında.',
    Platforms: 'Platformlar',
    'macOS and Android; the other webviews show their own picker.':
        "macOS ve Android; diğer webview'lar kendi seçicilerini gösterir.",
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-files` rolünü üstlenir. `replaces: 'page-files'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `app: { without: ['page-files'] }` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        "Bir yerine geçenin yanıt verdiği hook'lar [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) içinde.",
};
