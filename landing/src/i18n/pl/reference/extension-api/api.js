// The reference's "The api and doctor" page (src/reference/pages/extension-api/api.js) in Polish, keyed by its English.
export default {
    'Outputs and build services': 'Wyniki i usługi budowania',
    'An output declares how to make its files and what kind of file each one is.':
        'Wynik deklaruje, jak utworzyć swoje pliki i jakiego rodzaju jest każdy z nich.',
    'An output declares how to make its files and what kind of file each one is. An extension uses the services passed into its callbacks.':
        'Wynik deklaruje, jak utworzyć swoje pliki i jakiego rodzaju jest każdy z nich. Rozszerzenie korzysta z usług przekazywanych do jego wywołań zwrotnych.',
    'Output callbacks': 'Wywołania zwrotne wyniku',
    'The `outputs` map keys are the names selected by `-o`. An output that needs a web page sets `page: true`. The core asks the selected tool for the page before calling `assemble`. A development session serves the page separately.':
        'Klucze mapy `outputs` to nazwy wybierane przez `-o`. Wynik, który potrzebuje strony internetowej, ustawia `page: true`. Rdzeń prosi wybrane narzędzie o stronę, zanim wywoła `assemble`. Sesja deweloperska serwuje stronę osobno.',
    '`build` and `assemble` return a map from produced files to their publication names. A plain name copies files individually into the output directory. Use this for an editable project where Xcode or Gradle adds files. This mode cannot publish symbolic links.':
        '`build` i `assemble` zwracają mapę utworzonych plików na ich nazwy publikacji. Zwykła nazwa kopiuje pliki pojedynczo do katalogu wyników. Użyj tego dla edytowalnego projektu, do którego środowisko Xcode lub narzędzie Gradle dodaje pliki. Ten tryb nie może publikować dowiązań symbolicznych.',
    'An object such as `{ name, form, arch }` publishes the item as a unit. It preserves symbolic links. An unrelated file in an existing directory prevents replacement. Choose this for a self-contained bundle such as a macOS app.':
        'Obiekt taki jak `{ name, form, arch }` publikuje element jako całość. Zachowuje dowiązania symboliczne. Obcy plik w istniejącym katalogu uniemożliwia zastąpienie. Wybierz to dla samodzielnego pakietu, takiego jak aplikacja dla systemu macOS.',
    'The output’s `product` describes properties such as the app identity. The [publisher](/reference/extension-api/publishers/) receives shared properties once and platform-specific values on each file.':
        '`product` wyniku opisuje właściwości, takie jak tożsamość aplikacji. [Wydawca](/reference/extension-api/publishers/) otrzymuje wspólne właściwości raz, a wartości właściwe dla platformy przy każdym pliku.',
    Diagnostics: 'Diagnostyka',
    'Use `crossbind doctor` to check the project. A custom command receives its declared arguments and options. Use the supplied `run` service for programs and `settings` for machine settings. Shared build utilities are available from [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).':
        'Użyj `crossbind doctor`, aby sprawdzić projekt. Własne polecenie otrzymuje zadeklarowane argumenty i opcje. Do uruchamiania programów użyj dostarczonej usługi `run`, a do ustawień maszyny – `settings`. Wspólne narzędzia pomocnicze budowania są dostępne w [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies).',
};
