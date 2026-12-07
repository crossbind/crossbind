// The instance extension's page, its README (extensions/instance/README.md), in Turkish, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Bir masaüstü uygulamasını tek örnekte tutar, sonraki açılışları çalışan örneğe devreder.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Her uygulamada bulunduran `@crossbind/extension-app` ile gelir. Seçeneklerini ayarlayan bir uygulama onu kurar ve `crossbind.config.js` içinde bu seçeneklerle birlikte listeler:',
    Use: 'Kullanım',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Sonraki bir açılış, çalışan uygulamanın penceresini öne getirir ve argümanlarını ona verir.',
    Options: 'Seçenekler',
    '`single: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `single: false` turns that off.':
        "`single: true` uygulamayı tek örnekte tutar. Windows ve Linux'ta URL şemaları ya da dosya türleri olan bir uygulamada bu, sorulmadan açıktır, çünkü orada bir bağlantı ya da dosya uygulamayı yeniden başlatır; `single: false` bunu kapatır.",
    Platforms: 'Platformlar',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux ve Windows. Telefon her uygulamayı zaten tek örnekte tutar.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `without: ['instance']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`instance` rolünü üstlenir. `replaces: 'instance'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `without: ['instance']` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        'Bir açılışın nasıl devredildiği [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) içinde.',
};
