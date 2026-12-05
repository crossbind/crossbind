// The instance extension's page, its README (extensions/instance/README.md), in Polish, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Utrzymuje jedną instancję aplikacji desktopowej i przekazuje kolejne uruchomienia do działającej.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Kolejne uruchomienie przenosi okno działającej aplikacji na pierwszy plan i przekazuje jej swoje argumenty.',
    Options: 'Opcje',
    '`app.singleInstance: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `false` turns that off.':
        '`app.singleInstance: true` utrzymuje jedną instancję aplikacji. W systemach Windows i Linux aplikacja ze schematami URL lub typami plików ma to ustawienie automatycznie, ponieważ link lub plik uruchamia tam aplikację ponownie; `false` to wyłącza.',
    Platforms: 'Platformy',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux i Windows. Telefon sam utrzymuje każdą aplikację w jednej instancji.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `app: { without: ['instance'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.singleInstance` is true stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `instance`. Rozszerzenie z `replaces: 'instance'` ją przejmuje; `app: { without: ['instance'] }` w `crossbind.config.js` je pomija. Pominięcie go, gdy `app.singleInstance` ma wartość true, zatrzymuje budowanie. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) opisuje, jak przekazywane jest uruchomienie.',
};
