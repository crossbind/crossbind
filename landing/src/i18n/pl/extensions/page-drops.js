// The page-drops extension's page, its README (extensions/page-drops/README.md), in Polish, keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.':
        'Ścieżki plików upuszczonych na stronę na komputerze, których strona internetowa nigdy nie dostaje.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    'What it does': 'Działanie',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        'Gdy użytkownik upuści pliki na stronę na komputerze, strona dostaje zdarzenie `drop`, `{ paths, x, y }`: ich ścieżki bezwzględne, których strona internetowa nigdy nie dostaje, oraz miejsce upuszczenia. Własne zdarzenie `drop` strony nadal jest wywoływane, z obiektami `File`.',
    Platforms: 'Platformy',
    'macOS, Linux and Windows.': 'macOS, Linux i Windows.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `app: { without: ['page-drops'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `page-drops`. Rozszerzenie z `replaces: 'page-drops'` ją przejmuje; `app: { without: ['page-drops'] }` w `crossbind.config.js` je pomija. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) opisuje hooki, na które odpowiada zastępujące rozszerzenie.',
};
