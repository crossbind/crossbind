// The page-files extension's page, its README (extensions/page-files/README.md), in Polish, keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.":
        'Systemowe okno wyboru dla pola pliku na stronie, w systemach macOS i Android.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Jest dostarczane z pakietem `@crossbind/core-app-host`: nie trzeba niczego instalować ani dodawać do listy.',
    'What it does': 'Działanie',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        'Pole pliku na stronie otwiera systemowe okno wyboru, z typami i wyborem wielokrotnym, o które prosi pole. Okno wyboru zamyka się, gdy strona znika, zanim użytkownik coś wybierze: gdy zastępuje ją inna strona, kończy się jej źródło lub zamyka się jej okno.',
    Platforms: 'Platformy',
    'macOS and Android; the other webviews show their own picker.':
        'macOS i Android; pozostałe komponenty WebView pokazują własne okno wyboru.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni rolę `page-files`. Rozszerzenie z `replaces: 'page-files'` ją przejmuje; `app: { without: ['page-files'] }` w `crossbind.config.js` je pomija. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zastępujące rozszerzenie.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) opisuje hooki, na które odpowiada zastępujące rozszerzenie.',
};
