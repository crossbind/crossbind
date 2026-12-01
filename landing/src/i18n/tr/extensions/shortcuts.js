// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Turkish, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'Bir telefon uygulamasının simgesindeki hızlı işlemler.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    Options: 'Seçenekler',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems`, uygulama simgesinin hızlı işlemlerini listeler, örneğin `[{ type: 'new-note', title: 'New note' }]`. Uygulamada bu uzantı yalnızca bir işlem listelendiğinde bulunur.",
    Platforms: 'Platformlar',
    'iOS and Android.': 'iOS ve Android.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`shortcuts` rolünü üstlenir. `replaces: 'shortcuts'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `app: { without: ['shortcuts'] }` onu dışarıda bırakır. `app.shortcutItems` ayarlıyken onu dışarıda bırakmak derlemeyi durdurur. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        'Bir öğenin aldıkları [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) içinde.',
};
