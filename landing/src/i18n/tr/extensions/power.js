// The power extension's page, its README (extensions/power/README.md), in Turkish, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Sistem uyuyup uyandığında masaüstü sayfasına haber verir.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    Platforms: 'Platformlar',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux ve Windows; uygulamanın ilk penceresi açıldığı andan itibaren.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`power` rolünü üstlenir. `replaces: 'power'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `app: { without: ['power'] }` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        'Uygulamanın diğer olayları [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) içinde.',
};
