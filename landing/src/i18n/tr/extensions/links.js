// The links extension's page, its README (extensions/links/README.md), in Turkish, keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.':
        'URL şemaları ve telefonda sitelerinizin https bağlantıları.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        'Önce dinleyip sonra sormak, uygulamanın açıldığı bağlantı da dahil hiçbir bağlantıyı kaçırmaz.',
    Options: 'Seçenekler',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })`, bağlantıları uygulamayı açan şemaları adlandırır, örneğin `['myapp']`; iOS ve Android'de `app({ links })` de sitelerinizin https bağlantılarını, örneğin `['example.com/invite']`. Uygulamada bu uzantı yalnızca bunlardan biri ayarlıysa bulunur.",
    Platforms: 'Platformlar',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        "URL şemaları macOS, Linux, Windows, iOS ve Android'de; https bağlantıları iOS ve Android'de.",
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`links` rolünü üstlenir. `replaces: 'links'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `without: ['links']` onu dışarıda bırakır. `app({ urlSchemes })` ya da `app({ links })` ayarlıyken onu dışarıda bırakmak derlemeyi durdurur. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        'Her birinin kuralları [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) içinde.',
};
