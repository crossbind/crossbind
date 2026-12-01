// The activities extension's page, its README (extensions/activities/README.md), in Turkish, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        "iOS ve macOS'ta, sayfanın ayarladığı ve sürdürdüğü kullanıcı etkinlikleri için Handoff.",
    npm: 'npm',
    Source: 'Kaynak',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host` ile gelir: kurulacak ya da listelenecek bir şey yoktur.',
    Use: 'Kullanım',
    Options: 'Seçenekler',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes`, uygulamanın ayarladığı ve sürdürdüğü kullanıcı etkinliklerinin türlerini listeler, örneğin `['com.example.notes.edit']`. Uygulamada bu uzantı yalnızca bir tür listelendiğinde bulunur.",
    Platforms: 'Platformlar',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS ve macOS. Başka platformlarda `app.setUserActivity` reddedilir.',
    'Replace or leave out': 'Değiştirmek ya da dışarıda bırakmak',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "`activities` rolünü üstlenir. `replaces: 'activities'` taşıyan bir uzantı bu rolü alır; `crossbind.config.js` içindeki `app: { without: ['activities'] }` onu dışarıda bırakır. `app.activityTypes` ayarlıyken onu dışarıda bırakmak derlemeyi durdurur. Nasıl yapılacağını [rehber](/guide/extensions/#replace), bir yerine geçenin neye yanıt verdiğini de [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) gösterir.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        'Bir türün kuralları [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) içinde.',
};
