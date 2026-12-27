// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Polish, keyed by its English.
export default {
    Configuration: 'Konfiguracja',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Ustaw domyślne wartości budowania w pliku crossbind.config.js lub crossbind.config.mjs w katalogu głównym projektu.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Ustaw domyślne wartości budowania w pliku `crossbind.config.js` lub `crossbind.config.mjs` w katalogu głównym projektu. Plik eksportuje jeden obiekt. Opcje środowiska uruchomieniowego należą do [initNative](/reference/js/init-native/).',
    'A browser project': 'Projekt dla przeglądarki',
    'Project and extensions': 'Projekt i rozszerzenia',
    'Base name for files. Defaults to the package name without its scope.':
        'Nazwa bazowa plików. Domyślnie nazwa pakietu bez zakresu.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Tablica deskryptorów rozszerzeń lub funkcja `{ platform }`, która ją zwraca. Zaimportuj pakiet i wywołaj jego domyślny eksport z jego opcjami.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Nazwy rozszerzeń do pominięcia, na przykład `['deb', 'zip']`. Wymagany pakiet może sprawić, że ten wybór będzie nieprawidłowy.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Zmień [ustawienia biblioteki](/reference/config/overrides/) według nazwy rozszerzenia.',
    Directories: 'Katalogi',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Jeden folder lub lista folderów ze źródłami natywnymi. Ścieżki są względne wobec projektu.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Folder na gotowe pliki. Domyślnie `dist`. Użyj `release` dla aplikacji, której narzędzie webowe zapisuje do `dist`. Oba katalogi muszą być rozdzielne, także przez dowiązania symboliczne.',
    'C++ sources': 'Źródła C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Przekaż [rozszerzeniu C++](/reference/extension-options/cpp/) dodatkowe katalogi, na przykład `cpp({ headerDir: ['include'] })`.",
    Targets: 'Cele',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Nazwa lub lista. Wbudowane możliwości to między innymi `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` i `wasi-http`. Rozszerzenia mogą dodawać wyniki, takie jak `app` i `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Lista platform. Użyj `host` dla tej maszyny albo wybierz `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` lub `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Architektura, tablica lub funkcja, która wybiera architektury. Aplikacja dla systemu macOS domyślnie łączy arm64 i x64.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Wybierz `st` lub `mt` albo tablicę dla wyników, które dają wybór.',
    'Settings that vary by target': 'Ustawienia zależne od celu',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Poniższe ustawienia przyjmują też funkcje celu. Zwrócenie `null` lub `undefined` zostawia ustawienie z wartością domyślną dla tego celu. Ustawieniu podanemu wprost nadaj wartość zadeklarowanego typu.',
    'List of compiler arguments for project sources.': 'Lista argumentów kompilatora dla źródeł projektu.',
    'List of linker arguments.': 'Lista argumentów linkera.',
    'Map environment names to string values.': 'Mapuje nazwy zmiennych środowiskowych na wartości tekstowe.',
    'Map data files to their destinations in the build.': 'Mapuje pliki danych na ich miejsca docelowe w budowaniu.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Nazwy lub prefiksy zakończone `*`, przekazywane do programów WASI. Tylko projekt aplikacji może udostępnić każdą zmienną za pomocą `['*']`.",
    'Apps and stores': 'Aplikacje i sklepy',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Wybierz narzędzie według nazwy, gdy kilka ma pliki konfiguracyjne. Dla własnego budowania podaj tablicę polecenia, na przykład `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Lista nazw sklepów używanych domyślnie przez polecenia przesyłania, wydawania i sklepu.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Rozszerzenie wyniku deklaruje, co tworzy. Tożsamość i opcje wyświetlania aplikacji ustaw w [app()](/reference/app/window/). Archiwum i szczegóły przepisu biblioteki ustaw w [library](/reference/extension-api/libraries/).',
    'Type declarations': 'Deklaracje typów',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Użyj `sync` lub `promise` jako stylu generowanych deklaracji. Z `-sJSPI` w `linkFlags` jest to samo z siebie `promise`.',
    'License metadata': 'Metadane licencji',
    'Tag identifying the source revision in the license information.':
        'Tag, który wskazuje rewizję źródeł w informacjach o licencji.',
    'Runtime settings': 'Ustawienia środowiska uruchomieniowego',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Jedno budowanie może obejmować kilka platform naraz. [Wybierz wynik w wierszu poleceń](/reference/cli/build/), aby je zawęzić. Workery i pliki konfiguruj przy inicjalizacji modułu.',
    none: 'brak',
    App: 'Aplikacja',
    Export: 'Eksport',
};
