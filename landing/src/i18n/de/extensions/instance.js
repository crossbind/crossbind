// The instance extension's page, its README (extensions/instance/README.md), in German, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Hält eine Desktop-App bei einer Instanz und übergibt spätere Starts an die laufende.',
    npm: 'npm',
    Source: 'Quelle',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Sie kommt mit `@crossbind/extension-app`, das sie in jeder App hat. Eine App, die ihre Optionen setzt, installiert sie und listet sie mit ihnen in `crossbind.config.js`:',
    Use: 'Verwendung',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Ein späterer Start holt das Fenster der laufenden App in den Vordergrund und übergibt ihr seine Argumente.',
    Options: 'Optionen',
    '`single: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `single: false` turns that off.':
        '`single: true` hält die App bei einer Instanz. Unter Windows und Linux hat eine App mit URL-Schemas oder Dateitypen das von selbst, da dort ein Link oder eine Datei die App erneut startet; `single: false` schaltet das ab.',
    Platforms: 'Plattformen',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux und Windows. Ein Smartphone hält selbst jede App bei einer Instanz.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `without: ['instance']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Sie hat die Rolle `instance`. Eine Erweiterung mit `replaces: 'instance'` übernimmt sie; `without: ['instance']` in `crossbind.config.js` lässt sie weg. [Der Leitfaden](/guide/extensions/#replace) zeigt, wie, und [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), was ein Ersatz beantwortet.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) beschreibt, wie ein Start übergeben wird.',
};
