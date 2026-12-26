// The language extension's page, its README (extensions/language/README.md), in Turkish, keyed by its English.
export default {
    language: 'language',
    "The language of an app whose page has several: it follows its user's system, or the one they choose in the app or in the system's settings.":
        'Sayfasında birden çok dil olan bir uygulamanın dili: kullanıcısının sistemini ya da uygulamada veya sistemin ayarlarında seçtiği dili izler.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install, and an app has it once its `crossbind.config.js` lists its languages, the default first:':
        '`@crossbind/extension-app` ile gelir: kurulacak bir şey yoktur; bir uygulama, `crossbind.config.js` dosyası dillerini varsayılanı başta olacak şekilde listelediğinde onu kullanır:',
    Use: 'Kullanım',
    '[The guide](/guide/app-languages/) shows it in an app, and [the reference](/reference/js/app/#language) says how the language is chosen and kept.':
        '[Rehber](/guide/app-languages/) onu bir uygulamada gösterir, [referans](/reference/js/app/#language) da dilin nasıl seçildiğini ve saklandığını anlatır.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `language`. An extension with `replaces: 'language'` takes it; `without: ['language']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "`language` rolünü üstlenir. `replaces: 'language'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `without: ['language']` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/using-extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [referans](/reference/extension-api/host/#the-host-s-own-extensions) gösterir.",
};
