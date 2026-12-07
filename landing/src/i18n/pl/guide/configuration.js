// The guide's "Configuration" page (src/guide/pages/configuration.js) in Polish, keyed by its English.
export default {
    Configuration: 'Konfiguracja',
    'Everything crossbind.config.js can declare, and how its paths resolve.':
        'Wszystko, co może zadeklarować plik crossbind.config.js, i sposób wyznaczania jego ścieżek.',
    '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.':
        'Plik `crossbind.config.js` znajduje się w katalogu głównym projektu i konfiguruje budowanie. Opcje czasu działania trafiają zamiast tego do `initNative(opts)`. Większości projektów wystarczą poniższe wiersze.',
    'The minimum': 'Minimum',
    'Always set paths.config': 'Zawsze ustawiaj paths.config',
    'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.':
        'Ścieżki względne są wyznaczane od tego pliku. Bez tego ustawienia budowanie uruchomione z innego folderu szuka źródeł w złym miejscu.',
    'Identity and extensions': 'Tożsamość i rozszerzenia',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Nadaje nazwę wynikowi (`lib<name>.a`) i folderowi przeglądarki `/opfs/<name>/`.',
    'your package name': 'nazwa Twojego pakietu',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).":
        "Biblioteki, źródła pakietów, języki i rozszerzenia aplikacji, każde jako `crossbind.extension.js` swojego pakietu wywołany z opcjami, które `crossbind add` instaluje i wpisuje na listę. Własne biblioteki biblioteki przychodzą razem z nią, a wielowątkowa biblioteka sprawia, że budowanie jest `mt` ([Wątki i workery](/guide/threading/#mt)). `cpp({ … })` udostępnia JavaScriptowi własne pliki nagłówkowe C i C++ projektu ([niżej](#cpp)), `cargo({ … })` zawiera crate'y importowane przez `cargo:`, a `conan({ … })` pakiety importowane przez `conan:`: zobacz [Rust](/guide/rust/) i [Conan](/guide/conan/).",
    'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).':
        'Biblioteka budowana ponownie ze źródeł z innymi flagami oraz pominięte biblioteki i rozszerzenia, odczytywane tylko w budowanym projekcie: zobacz [Budowanie ze źródeł](/guide/libraries/#rebuild).',
    Paths: 'Ścieżki',
    'Always `import.meta.url`.': 'Zawsze `import.meta.url`.',
    'The project root.': 'Katalog główny projektu.',
    'the folder of `config`': 'folder ścieżki `config`',
    'A root above the project, for a monorepo (see below).':
        'Katalog główny powyżej projektu, dla monorepo (zobacz niżej).',
    'The C++ source roots, **an array**. Their order sets include precedence.':
        'Katalogi główne źródeł C++, **tablica**. Ich kolejność określa pierwszeństwo przy dołączaniu plików nagłówkowych.',
    'The build cache.': 'Pamięć podręczna budowania.',
    'The staging folder.': 'Folder pośredni.',
    'Where the built files go.': 'Miejsce, do którego trafiają zbudowane pliki.',
    'the same as `build`': 'to samo co `build`',
    'Set it only when your layout differs.': 'Ustawiaj tylko wtedy, gdy układ Twojego projektu jest inny.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker nie widzi niczego powyżej folderu projektu. W monorepo wskaż w `base` katalog główny repozytorium:',
    'C and C++ headers': 'Pliki nagłówkowe C i C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Własne pliki nagłówkowe projektu są udostępniane JavaScriptowi przez `cpp` z `@crossbind/extension-cpp`, które `crossbind add @crossbind/extension-cpp` instaluje i wpisuje na listę. Biblioteka dostarczająca pliki nagłówkowe przynosi je ze sobą, więc projekt, który importuje tylko pliki nagłówkowe swoich bibliotek, nie wpisuje nic więcej. Jego ustawienia to opcje jego wywołania:',
    'The folders of your headers and of your SWIG modules (`.i`), relative to this file.':
        'Foldery plików nagłówkowych i modułów SWIG (`.i`) projektu, względem tego pliku.',
    'The endings of headers and of SWIG modules.': 'Rozszerzenia plików nagłówkowych i modułów SWIG.',
    "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name.":
        'Pliki nagłówkowe bibliotek, które pakiet udostępnia w całości w swoich dodatkach Node.js, podane ścieżką lub nazwą pakietu.',
    "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).":
        'To, czego SWIG potrzebuje do odczytania plików nagłówkowych biblioteki; biblioteka przekazuje to cpp we własnym `crossbind.extension.js` i dotyczy to tylko jej plików nagłówkowych: zobacz [Publikowanie pakietów](/guide/publishing/#family).',
    Target: 'Cel',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` zawęża to, co jest budowane. Większość projektów ustawia tylko `runtime`: `'st'` (domyślnie) albo `'mt'`. `mt` stawia serwerowi większe wymagania; zobacz [Wątki i workery](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Ustawienia tylko dla niektórych celów. Wpis obowiązuje, gdy każde ustawione w nim pole (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) pasuje do celu.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Jego najczęstsze zastosowanie, dostarczanie plików danych, ma własną stronę: [Pliki danych](/guide/assets/).',
    App: 'Aplikacja',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` w `extensions` opisuje aplikację (`target: { runtimeEnv: 'app' }`) swoimi opcjami: jej nazwę, identyfikator, ikonę i okno, linki, które ją otwierają, oraz powody, które podaje przy dostępie do urządzeń. [Aplikacje](/guide/apps/#config) wymieniają każdą opcję. `extensions` wymienia też pozostałe rozszerzenia aplikacji, każde wywołane ze swoimi opcjami, na przykład `updater({ url, publicKey })`.",
    Export: 'Eksport',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` ma znaczenie tylko przy publikowaniu pakietu: opisuje, co otrzymują jego użytkownicy.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).":
        "`'cmake'` dla C i C++. Crate Rust zamiast tego ma na liście `rust({ crate: '.' })` w swoich `extensions` ([Publikowanie pakietów](/guide/publishing/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Nazwy bazowe plików `.a` tworzonych podczas budowania, po jednej na wpis.',
    'The include and library folder names inside `dist`.':
        'Nazwy folderów z plikami nagłówkowymi i bibliotekami wewnątrz `dist`.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Linkuje każde archiwum w całości, zamiast pomijać nieużywany kod. Używaj tego tylko wtedy, gdy elementy archiwum rejestrują się same w statycznych inicjalizatorach.',
    'TypeScript output': 'Deklaracje TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` opakowuje każdy wygenerowany typ zwracany w `Promise<...>`, na potrzeby środowisk z workerem.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Dla autorów pakietów: zapisuje jeden plik `.d.ts` dla publicznych plików nagłówkowych i konfiguruje `package.json`, aby importy `<pkg>/<any>.h` miały typy.',
    'The rest': 'Pozostałe opcje',
    "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Które rozszerzenia plików oznaczają źródła C i C++; rozszerzenia plików nagłówkowych i modułów SWIG określa cpp ([wyżej](#cpp)).',
    'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.':
        'Nie ustawiaj tego tutaj: hooki budowania należą do pliku `crossbind.build.js`, który jest scalany z tą konfiguracją.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Zastępuje sprawdzanie, czy cel jest włączony; domyślnie sprawdzane jest, czy istnieje jego wynik.',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).':
        'Ustawienia maszyny (runner, zespół Xcode, lokalny wasi-sdk) są w `~/.crossbind/config.json`, nigdy w konfiguracji projektu. Gdy ustawienie może zmienić więcej niż jedna warstwa, użyj najwyższej: zobacz [hierarchię nadpisań](/guide/architecture/#overrides).',
    'Not in this file: runtime options': 'Nie w tym pliku: opcje czasu działania',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` w `crossbind.config.js` nic nie robi. Opcje czasu działania trafiają do `initNative`:',
    'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).':
        'Wszystkie opcje opisuje strona [Runtime API](/guide/runtime-api/#options). Najbardziej zmieniają działanie te ze stron [Wątki i workery](/guide/threading/) i [Pliki](/guide/filesystem/).',
};
