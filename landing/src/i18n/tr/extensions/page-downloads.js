// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Turkish, keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        "Bir sayfanın indirmelerinin nereye gideceği; macOS, iOS ve Android'de sorarak, Linux'ta İndirilenler klasörüne kaydederek.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    'What it does': 'Ne yapar',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        "Sayfanın başlattığı bir indirme, örneğin `download` özniteliği olan bir bağlantı, nereye kaydedileceğini sorar: macOS'ta bir kaydetme panelinde, iOS'ta sistemin dışa aktarma sayfasında, Android'de ise kaydetme seçicisinde. Linux'ta kullanıcının İndirilenler klasörüne gider.",
    Platforms: 'Platformlar',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        "macOS, iOS, Android ve Linux; Windows'ta WebView2 kendi indirmelerini gösterir.",
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `without: ['page-downloads']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "`page-downloads` rolünü üstlenir. `replaces: 'page-downloads'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `without: ['page-downloads']` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/using-extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [referans](/reference/extension-api/host/#the-host-s-own-extensions) gösterir.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        "Bir yerine geçenin yanıt verdiği hook'lar [referansta](/reference/extension-api/page/#the-page-s-requests).",
};
