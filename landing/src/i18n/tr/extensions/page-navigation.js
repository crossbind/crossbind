// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Turkish, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Uygulamanın sayfalarını ve listelediği kaynakları (origin) yükler, kullanıcının izlediği diğer bağlantıları tarayıcıda açar.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Her uygulamada bulunduran `@crossbind/core-app-host` ile gelir. Seçeneklerini ayarlayan bir uygulama onu kurar ve `crossbind.config.js` içinde bu seçeneklerle birlikte listeler:',
    'What it does': 'Ne yapar',
    "The app's own pages load, and so do those of the origins `load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'Uygulamanın kendi sayfaları ve `load` değerinin listelediği kaynakların sayfaları yüklenir. Kullanıcının izlediği, başka bir kaynağa giden bağlantı varsayılan tarayıcıda açılır; başka hiçbir gezinme bir şey yüklemez. `page-authentication` rolünü de üstlenir ve orada hiçbir şeye yanıt vermez; bu yüzden host, HTTP oturum açmalarını ve sertifika hatalarını iptal eder. `page-authentication` rolünü alan bir uzantı bunlara yanıt verebilir.',
    Options: 'Seçenekler',
    "`load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`load`, uygulamada yüklenen kaynakları listeler, örneğin `['https://login.example.com']`.",
    Platforms: 'Platformlar',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows ve Android.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `without: ['page-navigation']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`page-authentication` ve `page-navigation` rollerini üstlenir. `replaces: 'page-authentication'` taşıyan bir uzantı yalnızca o rolü alır, gerisi bu uzantıda kalır; `crossbind.config.js` içindeki `without: ['page-navigation']` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        "Bir yerine geçenin yanıt verdiği hook'lar [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) içinde.",
};
