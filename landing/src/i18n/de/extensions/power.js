// The power extension's page, its README (extensions/power/README.md), in German, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Teilt einer Desktop-Seite mit, wann das System in den Ruhezustand wechselt und wieder aufwacht.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Sie kommt mit `@crossbind/core-app-host`: Es gibt nichts zu installieren oder einzutragen.',
    Use: 'Verwendung',
    Platforms: 'Plattformen',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux und Windows, ab dem Öffnen des ersten Fensters der App.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `power`. Eine Erweiterung mit `replaces: 'power'` übernimmt sie; `app: { without: ['power'] }` in `crossbind.config.js` lässt sie weg. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) enthält die anderen Ereignisse der App.',
};
