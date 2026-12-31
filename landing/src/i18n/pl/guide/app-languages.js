// The guide's "App languages" page (src/guide/pages/app-languages.js) in Polish, keyed by its English.
export default {
    'App languages': 'Języki aplikacji',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'Pokaż aplikację crossbind w języku użytkownika i pozwól wybrać w niej inny.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'Wymień języki swojej strony. Aplikacja otwiera się w tym, który preferuje system użytkownika, a strona może zaoferować pozostałe.',
    'List the languages': 'Lista języków',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        'Dodaj `languages` do `app()`, z językiem domyślnym na początku. Podaj powód użycia każdego urządzenia we wszystkich tych językach.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'System wyświetla teraz te języki dla twojej aplikacji, a własne okna dialogowe i menu aplikacji macOS pokazuje w używanym.',
    'Show the page in it': 'Pokazanie strony w tym języku',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` podaje język do pokazania. Teksty strony należą do ciebie: wczytaj je dowolną biblioteką i18n albo z osobnego pliku dla każdego języka.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        'Zdarzenie `active` przychodzi, gdy aplikacja wraca na pierwszy plan; w międzyczasie język mógł zostać zmieniony w ustawieniach systemu.',
    'Let the user choose': 'Wybór języka przez użytkownika',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` zapamiętuje język dla tej aplikacji, a `null` znów podąża za systemem. Odpowiada tak samo jak `read()`, więc strona zmienia się od razu.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'W iOS, macOS i Androidzie 13 lub nowszym wybór jest własnym ustawieniem systemu dla aplikacji, więc aplikacja i ustawienia systemu są zawsze zgodne. Android 12, Windows i Linux nie mają takiego ustawienia, więc aplikacja sama przechowuje wybór.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'To, co rysuje system, na przykład menu aplikacji macOS, przyjmuje nowy język przy następnym uruchomieniu aplikacji. Zobacz [funkcje](/reference/js/app/#language) i [ustawienia](/reference/app/window/#settings).',
    'Right-to-left languages': 'Języki pisane od prawej do lewej',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'Dla arabskiego, hebrajskiego lub perskiego ustaw na stronie `dir="rtl"`, a style pisz z użyciem właściwości logicznych, takich jak `margin-inline-start`.',
};
