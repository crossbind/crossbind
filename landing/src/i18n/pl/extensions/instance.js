// The instance extension's page, its README (extensions/instance/README.md), in Polish, keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.':
        'Utrzymuje jedną instancję aplikacji desktopowej i przekazuje kolejne uruchomienia do działającej.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Jest dostarczane z pakietem `@crossbind/extension-app`, który ma je w każdej aplikacji. Aplikacja, która ustawia jego opcje, instaluje je i wpisuje na listę razem z tymi opcjami w pliku `crossbind.config.js`:',
    Use: 'Użycie',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        'Kolejne uruchomienie przenosi okno działającej aplikacji na pierwszy plan i przekazuje jej swoje argumenty.',
    Options: 'Opcje',
    '`single: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `single: false` turns that off.':
        '`single: true` utrzymuje jedną instancję aplikacji. W systemach Windows i Linux aplikacja ze schematami URL lub typami plików ma to ustawienie automatycznie, ponieważ link lub plik uruchamia tam aplikację ponownie; `single: false` to wyłącza.',
    Platforms: 'Platformy',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS, Linux i Windows. Telefon sam utrzymuje każdą aplikację w jednej instancji.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `without: ['instance']` in `crossbind.config.js` leaves it out. [The guide](/guide/using-extensions/#replace) shows how, and [the reference](/reference/extension-api/host/#the-host-s-own-extensions) what a replacement answers.":
        "Pełni rolę `instance`. Rozszerzenie z `replaces: 'instance'` ją przejmuje; `without: ['instance']` w `crossbind.config.js` je pomija. [Przewodnik](/guide/using-extensions/#replace) pokazuje, jak to zrobić, a [dokumentacja referencyjna](/reference/extension-api/host/#the-host-s-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[The reference](/reference/app/links/#one-instance) has how a launch is handed over.':
        '[Dokumentacja referencyjna](/reference/app/links/#one-instance) opisuje, jak przekazywane jest uruchomienie.',
};
