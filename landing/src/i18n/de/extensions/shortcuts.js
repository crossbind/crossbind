// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in German, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'Die Schnellaktionen des Symbols einer Smartphone-App.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    Options: 'Optionen',
    "`app.shortcutItems` lists the quick actions of the app's icon, as `[{ type: 'new-note', title: 'New note' }]`. The app has this extension only where one is listed.":
        "`app.shortcutItems` listet die Schnellaktionen des App-Symbols auf, etwa `[{ type: 'new-note', title: 'New note' }]`. Die App hat diese Erweiterung nur, wenn eine aufgelistet ist.",
    Platforms: 'Plattformen',
    'iOS and Android.': 'iOS und Android.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `shortcuts`. An extension with `replaces: 'shortcuts'` takes it; `app: { without: ['shortcuts'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.shortcutItems` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `shortcuts`. Eine Erweiterung mit `replaces: 'shortcuts'` übernimmt sie; `app: { without: ['shortcuts'] }` in `crossbind.config.js` lässt sie weg. Sie wegzulassen, während `app.shortcutItems` gesetzt ist, stoppt den Build. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) enthält, was ein Eintrag annimmt.',
};
