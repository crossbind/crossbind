// The activities extension's page, its README (extensions/activities/README.md), in German, keyed by its English.
export default {
    activities: 'activities',
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'Handoff unter iOS und macOS, für die Benutzeraktivitäten, die die Seite setzt und fortsetzt.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    Options: 'Optionen',
    "`app.activityTypes` lists the types of user activities the app sets and continues, as `['com.example.notes.edit']`. The app has this extension only where a type is listed.":
        "`app.activityTypes` listet die Typen der Benutzeraktivitäten auf, die die App setzt und fortsetzt, etwa `['com.example.notes.edit']`. Die App hat diese Erweiterung nur, wenn ein Typ aufgelistet ist.",
    Platforms: 'Plattformen',
    'iOS and macOS. Elsewhere `app.setUserActivity` rejects.':
        'iOS und macOS. Anderswo lehnt `app.setUserActivity` ab.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `activities`. An extension with `replaces: 'activities'` takes it; `app: { without: ['activities'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.activityTypes` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `activities`. Eine Erweiterung mit `replaces: 'activities'` übernimmt sie; `app: { without: ['activities'] }` in `crossbind.config.js` lässt sie weg. Sie wegzulassen, während `app.activityTypes` gesetzt ist, stoppt den Build. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) has the rules of a type.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#user-activities) enthält die Regeln für einen Typ.',
};
