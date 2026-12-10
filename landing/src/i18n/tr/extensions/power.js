// The power extension's page, its README (extensions/power/README.md), in Turkish, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Sistem uyuyup uyandığında masaüstü sayfasına haber verir.',
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '`@crossbind/extension-app` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    Platforms: 'Platformlar',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux ve Windows; uygulamanın ilk penceresi açıldığı andan itibaren.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `without: ['power']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "`power` rolünü üstlenir. `replaces: 'power'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `without: ['power']` onu dışarıda bırakır. Nasıl yapılacağını [rehber](/guide/using-extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [referans](/reference/extension-api/host/#the-host-s-own-extensions) gösterir.",
    "[The reference](/reference/js/app/#events-and-callbacks) has the app's other events.":
        'Uygulamanın diğer olayları [referansta](/reference/js/app/#events-and-callbacks).',
};
