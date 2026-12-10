// The page-drops extension's page, its README (extensions/page-drops/README.md), in Turkish, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'Masaüstü sayfasına bırakılan dosyaların yolları; bir web sayfası bunları hiç almaz.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    'What it does': 'Ne yapar',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'Kullanıcı bir masaüstü sayfasına dosya bıraktığında sayfa `drop` olayını, `{ paths, x, y }` alır: dosyaların bir web sayfasının hiç almadığı mutlak yollarını ve bırakıldıkları yeri. Sayfanın kendi `drop` olayı da `File` nesneleriyle yine tetiklenir.',
    Platforms: 'Platformlar',
    'macOS, Linux and Windows.': 'macOS, Linux ve Windows.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `without: ['page-drops']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "`page-drops` rolünü üstlenir. `replaces: 'page-drops'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `without: ['page-drops']` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/using-extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [referans](/reference/extension-api/host/#the-host-s-own-extensions) gösterir.",
    '[The reference](/reference/extension-api/page/#the-page-s-requests) has the hooks a replacement answers.':
        "Bir yerine geçenin yanıt verdiği hook'lar [referansta](/reference/extension-api/page/#the-page-s-requests).",
};
