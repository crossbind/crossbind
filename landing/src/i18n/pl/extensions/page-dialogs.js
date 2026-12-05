// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Polish, keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.":
        'Funkcje alert, confirm i prompt strony jako systemowe okna dialogowe.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    'What it does': 'Działanie',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        'Funkcje `alert()`, `confirm()` i `prompt()` strony wyświetlają się jako systemowe okna dialogowe z nazwą aplikacji, a na stronie ze źródła obsługiwanego przez rozszerzenie – z etykietą tego źródła, a strona czeka na odpowiedź, tak jak w przeglądarce.',
    Platforms: 'Platformy',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows i Android.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `page-dialogs`. Rozszerzenie z `replaces: 'page-dialogs'` ją przejmuje; `app: { without: ['page-dialogs'] }` w `crossbind.config.js` je pomija. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) opisuje hooki, na które odpowiada zastępujące rozszerzenie.',
};
