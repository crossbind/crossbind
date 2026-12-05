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
    'Identity and dependencies': 'Tożsamość i zależności',
    'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.':
        'Nadaje nazwę wynikowi (`lib<name>.a`) i folderowi przeglądarki `/opfs/<name>/`.',
    'your package name': 'nazwa Twojego pakietu',
    "Other packages' configs, each imported from a platform variant such as `@crossbind/port-*-wasm/crossbind.config.js`, one per platform you build. Their own dependencies come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)).":
        'Konfiguracje innych pakietów, każda zaimportowana z wariantu platformy, takiego jak `@crossbind/port-*-wasm/crossbind.config.js`, po jednej dla każdej budowanej platformy. Ich własne zależności też są dołączane, a wielowątkowa zależność sprawia, że Twoja kompilacja jest `mt` ([Wątki i workery](/guide/threading/#mt)).',
    'What the project takes from outside npm: `packages.cargo` holds the crates `cargo:` imports (crate name and Cargo dependency spec), `packages.conan` the packages `conan:` imports. See [Rust](/guide/rust/) and [Conan](/guide/conan/).':
        "To, co projekt pobiera spoza rejestru npm: `packages.cargo` zawiera crate'y importowane przez `cargo:` (nazwa crate'a i specyfikacja zależności Cargo), a `packages.conan` – pakiety importowane przez `conan:`. Zobacz [Rust](/guide/rust/) i [Conan](/guide/conan/).",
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
    'Set them only when your layout differs.': 'Ustawiaj je tylko wtedy, gdy układ Twojego projektu jest inny.',
    'derived from `native`': 'wyznaczane na podstawie `native`',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker nie widzi niczego powyżej folderu projektu. W monorepo wskaż w `base` katalog główny repozytorium:',
    Target: 'Cel',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).":
        "`target` zawęża to, co jest budowane. Większość projektów ustawia tylko `runtime`: `'st'` (domyślnie) albo `'mt'`. `mt` stawia serwerowi większe wymagania; zobacz [Wątki i workery](/guide/threading/).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Ustawienia tylko dla niektórych celów. Wpis obowiązuje, gdy każde ustawione w nim pole (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) pasuje do celu.',
    'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).':
        'Jego najczęstsze zastosowanie, dostarczanie plików danych, ma własną stronę: [Pliki danych](/guide/assets/).',
    App: 'Aplikacja',
    "`app` describes an app (`target: { runtimeEnv: 'app' }`): its name, id, icon and window, the links that open it, the reasons it gives for devices, and its updates. [Apps](/guide/apps/#config) lists every key. `extensions` lists the app's extensions, each from its package's `crossbind.extension.js`.":
        "`app` opisuje aplikację (`target: { runtimeEnv: 'app' }`): jej nazwę, identyfikator, ikonę i okno, otwierające ją linki, uzasadnienia próśb o dostęp do urządzeń oraz aktualizacje. Wszystkie klucze wymienia strona [Aplikacje](/guide/apps/#config). `extensions` wymienia rozszerzenia aplikacji, każde z pliku `crossbind.extension.js` jego pakietu.",
    Export: 'Eksport',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` ma znaczenie tylko przy publikowaniu pakietu: opisuje, co otrzymują jego użytkownicy.',
    "`'cmake'` for C and C++, or `'cargo'` for a Rust crate built per platform.":
        "`'cmake'` dla C i C++ albo `'cargo'` dla crate'a Rust budowanego osobno dla każdej platformy.",
    '`cargo` only: the folder that holds `Cargo.toml`.': 'Tylko `cargo`: folder, który zawiera `Cargo.toml`.',
    'The `.a` basenames the build makes, one per entry.':
        'Nazwy bazowe plików `.a` tworzonych podczas budowania, po jednej na wpis.',
    'The include and library folder names inside `dist`.':
        'Nazwy folderów z plikami nagłówkowymi i bibliotekami wewnątrz `dist`.',
    'Extra `Vec<T>` classes to expose without touching the Rust source.':
        'Dodatkowe klasy `Vec<T>` do udostępnienia bez zmieniania kodu źródłowego Rust.',
    'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.':
        'Linkuje każde archiwum w całości, zamiast pomijać nieużywany kod. Używaj tego tylko wtedy, gdy elementy archiwum rejestrują się same w statycznych inicjalizatorach.',
    'TypeScript output': 'Deklaracje TypeScript',
    "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.":
        "`'promise'` opakowuje każdy wygenerowany typ zwracany w `Promise<...>`, na potrzeby środowisk z workerem.",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Dla autorów pakietów: zapisuje jeden plik `.d.ts` dla publicznych plików nagłówkowych i konfiguruje `package.json`, aby importy `<pkg>/<any>.h` miały typy.',
    'The rest': 'Pozostałe opcje',
    'Which file extensions count as headers, sources and SWIG modules.':
        'Które rozszerzenia plików oznaczają pliki nagłówkowe, źródła i moduły SWIG.',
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
