// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Turkish, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        "Bir sayfanın indirmelerinin nereye gideceği; macOS, iOS ve Android'de sorarak, Linux'ta İndirilenler klasörüne kaydederek.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    'What it does': 'Ne yapar',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        "Sayfanın başlattığı bir indirme, örneğin `download` özniteliği olan bir bağlantı, nereye kaydedileceğini sorar: macOS'ta bir kaydetme panelinde, iOS'ta sistemin dışa aktarma sayfasında, Android'de ise kaydetme seçicisinde. Linux'ta kullanıcının İndirilenler klasörüne gider.",
    Platforms: 'Platformlar',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        "macOS, iOS, Android ve Linux; Windows'ta WebView2 kendi indirmelerini gösterir.",
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-downloads` rolünü üstlenir. `replaces: 'page-downloads'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `app: { without: ['page-downloads'] }` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        "Bir yerine geçenin yanıt verdiği hook'lar [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) içinde.",
};
