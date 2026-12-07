// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Polish, keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        'Ładuje strony aplikacji i wymienione przez nią źródła, a inne linki, w które klika użytkownik, otwiera w przeglądarce.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'It comes with `@crossbind/extension-app`, which has it in every app. An app that sets its options installs it and lists it with them in `crossbind.config.js`:':
        'Jest dostarczane z pakietem `@crossbind/extension-app`, który ma je w każdej aplikacji. Aplikacja, która ustawia jego opcje, instaluje je i wpisuje na listę razem z tymi opcjami w pliku `crossbind.config.js`:',
    'What it does': 'Działanie',
    "The app's own pages load, and so do those of the origins `load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        'Ładują się własne strony aplikacji oraz strony źródeł wymienionych w `load`. Link do innego źródła, w który kliknie użytkownik, otwiera się w domyślnej przeglądarce; każda inna nawigacja niczego nie ładuje. Rozszerzenie pełni też rolę `page-authentication` i niczego w niej nie odpowiada, więc host anuluje logowania HTTP i błędy certyfikatów; rozszerzenie, które przejmie `page-authentication`, może na nie odpowiadać.',
    Options: 'Opcje',
    "`load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`load` wymienia źródła, które ładują się w aplikacji, na przykład `['https://login.example.com']`.",
    Platforms: 'Platformy',
    'macOS, iOS, Linux, Windows and Android.': 'macOS, iOS, Linux, Windows i Android.',
    'Replace or leave out': 'Zastąpienie lub pominięcie',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `without: ['page-navigation']` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Pełni role `page-authentication` i `page-navigation`. Rozszerzenie z `replaces: 'page-authentication'` przejmuje tylko tę rolę, a to zachowuje resztę; `without: ['page-navigation']` w `crossbind.config.js` je pomija. [Przewodnik](/guide/extensions/#replace) pokazuje, jak to zrobić, a [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) – na co musi odpowiadać zamiennik.",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) opisuje hooki, na które odpowiada zastępujące rozszerzenie.',
};
