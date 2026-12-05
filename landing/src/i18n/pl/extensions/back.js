// The back extension's page, its README (extensions/back/README.md), in Polish, keyed by its English.
export default {
    back: 'back',
    "Android's Back, which a page takes while it shows what Back closes.":
        'Przycisk Wstecz systemu Android, który strona przejmuje, gdy pokazuje coś, co Wstecz zamyka.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "`back.take(listener)` resolves once the app holds Back for the page, with the function that lets go of it. While it is taken, each Back calls `listener` and does nothing else: the page's history stays where it is, and the app stays in front. Of several takers the newest alone hears a Back, and once it lets go, the one before it hears the next. While the keyboard shows, Back is the keyboard's, as it is with none taken: it takes the keyboard down, and no listener hears it; the next Back is the newest taker's. With none, Back is the app's own: back in the page's history first, and out of the app with none, by the system's own back, whose animation of leaving shows.":
        '`back.take(listener)` zwraca Promise z funkcją, która zwalnia przycisk Wstecz; spełnia się on, gdy aplikacja przejmie ten przycisk dla strony. Dopóki jest przejęty, każde naciśnięcie Wstecz wywołuje `listener` i nic więcej: historia strony pozostaje tam, gdzie jest, a aplikacja zostaje na pierwszym planie. Spośród kilku przejęć naciśnięcie trafia tylko do najnowszego, a gdy ono zwolni przycisk, następne trafia do poprzedniego. Gdy widoczna jest klawiatura, Wstecz należy do klawiatury, tak jak wtedy, gdy nikt go nie przejął: chowa klawiaturę i żadna funkcja nasłuchująca go nie słyszy; następne naciśnięcie trafia do najnowszego przejęcia. Gdy nikt go nie przejął, Wstecz należy do samej aplikacji: najpierw cofa w historii strony, a gdy historii nie ma, zamyka aplikację systemowym cofnięciem, z widoczną animacją wyjścia.',
    "The function that lets go returns nothing and may be called again. A page that goes, by a reload or another page, lets go of all it took. A `listener` that throws leaves Back taken, and its error is the page's, as any uncaught one.":
        'Funkcja zwalniająca niczego nie zwraca i można ją wywołać ponownie. Strona, która znika, przez przeładowanie lub przejście do innej strony, zwalnia wszystko, co przejęła. `listener`, który zgłasza wyjątek, pozostawia Wstecz przejęty, a jego błąd należy do strony, jak każdy nieprzechwycony błąd.',
    Platforms: 'Platformy',
    "Android, for pages of the role `app`: a page of another role, as a project's in the crossbind app, is refused in the host's words for a role. macOS, iOS, Linux and Windows have no Back: there `back.take` resolves with a function that does nothing, asks the app for nothing, and never calls `listener`.":
        'Android, dla stron z rolą `app`: strona z inną rolą, na przykład strona projektu w aplikacji crossbind, jest odrzucana ze standardowym komunikatem hosta o roli. Systemy macOS, iOS, Linux i Windows nie mają przycisku Wstecz: tam `back.take` zwraca Promise z funkcją, która nic nie robi, o nic nie prosi aplikacji i nigdy nie wywołuje `listener`.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `back`. An extension with `replaces: 'back'` takes it; `app: { without: ['back'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `back`. Rozszerzenie z `replaces: 'back'` ją przejmuje; `app: { without: ['back'] }` w `crossbind.config.js` je pomija. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has the app's other functions.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) opisuje pozostałe funkcje aplikacji.',
};
