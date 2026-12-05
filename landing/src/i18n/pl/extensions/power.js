// The power extension's page, its README (extensions/power/README.md), in Polish, keyed by its English.
export default {
    power: 'power',
    'Tells a desktop page when the system sleeps and wakes.':
        'Informuje stronę na komputerze, kiedy system przechodzi w stan uśpienia i się wybudza.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    Platforms: 'Platformy',
    "macOS, Linux and Windows, from the time the app's first window opens.":
        'macOS, Linux i Windows, od chwili otwarcia pierwszego okna aplikacji.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `power`. An extension with `replaces: 'power'` takes it; `app: { without: ['power'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `power`. Rozszerzenie z `replaces: 'power'` ją przejmuje; `app: { without: ['power'] }` w `crossbind.config.js` je pomija. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) has the app's other events.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#events-and-callbacks) opisuje pozostałe zdarzenia aplikacji.',
};
