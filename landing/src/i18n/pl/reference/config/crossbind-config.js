// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Polish, keyed by its English.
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
    'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.':
        'Nadaje nazwę wynikowi, `lib<name>.a` i `<name>.xcframework`, oraz folderom przeglądarki `/opfs/<name>/` i `/memfs/<name>/`.',
    'your package name, else `crossbindsample`': 'nazwa Twojego pakietu, a w przeciwnym razie `crossbindsample`',
    "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package's `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).":
        "Biblioteki, źródła pakietów, języki i rozszerzenia aplikacji, każde jako `crossbind.extension.js` swojego pakietu wywołany z opcjami, które `crossbind add` instaluje i wpisuje na listę. Własne biblioteki biblioteki przychodzą razem z nią, a wielowątkowa biblioteka sprawia, że Twoje budowanie jest `mt` ([Wątki i workery](/guide/threads/#mt)). `cpp({ … })` udostępnia w kodzie JavaScript własne pliki nagłówkowe C i C++ projektu ([niżej](#cpp)), `cargo({ … })` zawiera crate'y importowane przez `cargo:`, a `conan({ … })` pakiety importowane przez `conan:`: zobacz [Rust](/guide/rust/) i [Conan](/guide/conan/). Rozszerzenie można też napisać w samej konfiguracji, jako obiekt o kształcie, jaki daje `crossbind.extension.js` pakietu ([Deskryptor i role](/reference/extension-api/descriptor/)).",
    "The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind's own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.":
        'Biblioteki i rozszerzenia, które projekt pomija, według nazwy: biblioteka, którą zlinkowałby jego graf, rozszerzenie, które wnosi graf, albo jedno z własnych rozszerzeń crossbind, które ma aplikacja, na przykład `menu`, wraz z tym, co strona z niego wywołuje, jego poleceniami, sklepami i instalatorami. Opcja aplikacji odczytywana przez jedno z nich zatrzymuje budowanie. Odczytywane tylko w budowanym projekcie.',
    none: 'brak',
    "The libraries the project builds from source otherwise than their recipes say, by name, with the recipe's keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library's feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal's call. Read in the project being built alone: in a library's own build, one that changes a dependency is reported, and stops the build npm runs before publishing.":
        "Biblioteki, które projekt buduje ze źródeł inaczej, niż mówią ich przepisy, według nazwy, z kluczami przepisu, na przykład `zlib: { rebuild: true }` lub `proj: { getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'] }`: zobacz [Budowanie ze źródeł](/guide/prebuilt-libraries/#rebuild) i [Dostosowywanie kompilacji](/guide/customizing-a-build/). Trafia tu też flaga funkcji biblioteki pominięta przez jej autora, na przykład `gdal: { features: { gpsbabel: { getBuildParams } } }`, którą projekt włącza w wywołaniu gdal. Odczytywane tylko w budowanym projekcie: we własnym budowaniu biblioteki ustawienie, które zmienia zależność, jest zgłaszane i zatrzymuje budowanie uruchamiane przez npm przed publikacją.",
    "`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project's targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).":
        '`crossbind add <package>` instaluje rozszerzenie i wpisuje je na listę w `extensions`; dla biblioteki instaluje też pakiety platform celów projektu. Rozszerzenia wnoszone przez rozszerzenie przychodzą razem z nim, w jednym grafie z tej listy, którego zasady opisuje sekcja [Graf](/reference/extension-api/libraries/#the-graph).',
    "A library's features are its optional parts: a list turns them on, as `gdal({ features: ['jpeg2000'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.":
        "Flagi funkcji biblioteki to jej opcjonalne części: lista je włącza, na przykład `gdal({ features: ['jpeg2000'] })`, a `{ curl: false }` wyłącza jedną z nich. Gotowa biblioteka, której brakuje tego, czego żąda graf, jest raz budowana ze źródeł z tym, czego zażądał każdy deklarujący.",
    "A package source takes its packages as its call's parameters: `conan` a version, a Conan range such as `'[>=1.3 <2]'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).":
        "Źródło pakietów przyjmuje swoje pakiety jako parametry wywołania: `conan` wersję, zakres Conan, taki jak `'[>=1.3 <2]'`, lub `{ version, options }`, a `cargo` wersję lub `{ version, features, defaultFeatures }`, wnosząc ze sobą `rust`. Biblioteka lub rozszerzenie deklaruje własne pakiety w ten sam sposób, każde źródło scala to, co otrzymuje, a gdy dwa się nie zgadzają, decyduje projekt. Niezadeklarowany import `conan:` lub `cargo:` zatrzymuje budowanie. Ich opcje: [conan()](/reference/extension-options/conan/) i [rust() i cargo()](/reference/extension-options/rust/).",
    Paths: 'Ścieżki',
    'Always `import.meta.url`.': 'Zawsze `import.meta.url`.',
    'The project root.': 'Katalog główny projektu.',
    'the folder of `config`, else the current folder': 'folder `config`, a w przeciwnym razie bieżący folder',
    'A root above the project, for a monorepo (see below).':
        'Katalog główny powyżej projektu, dla monorepo (zobacz niżej).',
    'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.':
        'Katalogi główne źródeł C++, **tablica**. Ich kolejność określa pierwszeństwo przy dołączaniu plików nagłówkowych. `cpp()` znajduje tu pliki nagłówkowe i moduły SWIG, chyba że jego `paths` mówią inaczej.',
    'The build cache.': 'Pamięć podręczna budowania.',
    'The staging folder.': 'Folder pośredni.',
    'Where the built files go.': 'Miejsce, do którego trafiają zbudowane pliki.',
    'the same as `build`': 'to samo co `build`',
    'The path of `CMakeLists.txt`. Set it only when your layout differs.':
        'Ścieżka do `CMakeLists.txt`. Ustawiaj ją tylko wtedy, gdy układ Twojego projektu jest inny.',
    'They resolve in this order:': 'Są rozwiązywane w tej kolejności:',
    'With `paths.config`, `paths.project` defaults to its folder.':
        'Gdy ustawiono `paths.config`, `paths.project` domyślnie wskazuje jego folder.',
    'A `paths.project` given resolves to an absolute path.':
        'Podane `paths.project` jest rozwiązywane do ścieżki bezwzględnej.',
    'With neither, the project is the current folder.': 'Bez żadnego z nich projektem jest bieżący folder.',
    'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.':
        'Każda inna ścieżka, `base`, `cache`, `build`, `output`, `native` i `cmake`, jest następnie rozwiązywana względem `paths.project`.',
    'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:':
        'Docker nie widzi niczego powyżej folderu projektu. W monorepo wskaż w `base` katalog główny repozytorium:',
    'C and C++ headers': 'Pliki nagłówkowe C i C++',
    "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:":
        'Własne pliki nagłówkowe projektu są udostępniane JavaScriptowi przez `cpp` z `@crossbind/extension-cpp`, które `crossbind add @crossbind/extension-cpp` instaluje i wpisuje na listę. Biblioteka dostarczająca pliki nagłówkowe przynosi je ze sobą, więc projekt, który importuje tylko pliki nagłówkowe swoich bibliotek, nie wpisuje nic więcej. Jego ustawienia to opcje jego wywołania:',
    '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.':
        '[cpp()](/reference/extension-options/cpp/) wymienia każdą opcję z jej wartością domyślną.',
    Target: 'Cel',
    "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).":
        "`target` zawęża to, co jest budowane. Większość projektów ustawia tylko `runtime`: `'st'` (domyślnie) albo `'mt'`. `mt` stawia serwerowi większe wymagania; zobacz [Wątki i workery](/guide/threads/).",
    "`'st'`, single-threaded, or `'mt'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser's production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `'mt'` makes it `'mt'`.":
        "`'st'`, jednowątkowy, lub `'mt'`, wielowątkowy wasm, który wymaga `SharedArrayBuffer`, a więc nagłówków COOP/COEP w środowisku produkcyjnym przeglądarki ([Wątki i workery](/guide/threads/)). Biblioteka z `extensions`, która jest `'mt'`, ustawia `'mt'`.",
    "The binary a build makes: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` or `'app'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `'node'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `'native'` an executable on those four. Under `-p wasi`, `'wasi'` is a command and `'http'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `'app'` is an app's host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin's build the app's ([Apps](/guide/apps/)).":
        "Plik binarny tworzony przez budowanie: `'browser'`, `'edge'`, `'node'`, `'native'`, `'wasi'`, `'http'` lub `'app'`. Zwykle nieustawiony: wtyczki bundlerów wybierają własny, a w wierszu poleceń `-e` wybiera jeden lub więcej i ma pierwszeństwo przed tym ustawieniem. Bez żadnego z nich `crossbind build` tworzy tylko archiwa statyczne w `<paths.output>/prebuilt/<target>/`. `'node'` to moduł wasm przy `-p wasm` i addon Node-API przy `-p darwin`, `linux`, `linuxmusl` lub `win32`, a `'native'` to plik wykonywalny na tych czterech. Przy `-p wasi` `'wasi'` to polecenie, a `'http'` komponent usługi wasi:http ([Programy i WASI](/guide/executables/)). `'app'` to host aplikacji przy `-p darwin` lub `linux`, projekt Xcode przy `-p ios` i projekt Gradle przy `-p android`; ustawione tutaj sprawia też, że budowanie wtyczki Vite jest budowaniem aplikacji ([Aplikacje](/guide/apps/)).",
    targetSpecs: 'targetSpecs',
    'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.':
        'Ustawienia tylko dla niektórych celów. Wpis obowiązuje, gdy każde ustawione w nim pole (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) pasuje do celu.',
    'An entry applies where each of these it sets matches:':
        'Wpis obowiązuje tam, gdzie pasuje każde z ustawionych w nim pól:',
    "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` or `'win32'`":
        "`'wasm'`, `'wasi'`, `'android'`, `'ios'`, `'darwin'`, `'linux'`, `'linuxmusl'` lub `'win32'`",
    "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` or `'x64'`":
        "`'wasm32'`, `'wasm64'`, `'arm64-v8a'`, `'x86_64'`, `'iphoneos'`, `'iphonesimulator'`, `'arm64'` lub `'x64'`",
    "`'st'` or `'mt'`": "`'st'` lub `'mt'`",
    "`'release'` or `'debug'`": "`'release'` lub `'debug'`",
    "`'browser'`, `'node'` or `'edge'`": "`'browser'`, `'node'` lub `'edge'`",
    'And its `specs`:': 'Oraz jego `specs`:',
    'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).':
        'Flagi kompilatora dla źródeł, które crossbind kompiluje sam ([Punkty nadpisania](/reference/config/overrides/)).',
    '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.':
        'Flagi `-s` i `-O` dla emcc, tylko w wasm. Występują po domyślnym `-O3`, więc `-Oz` lub `-Os` ma pierwszeństwo.',
    "Flags added to the link of a wasi command, on platform `'wasi'` alone ([Executables and WASI](/guide/executables/)).":
        "Flagi dodawane do linkowania polecenia wasi, tylko na platformie `'wasi'` ([Programy i WASI](/guide/executables/)).",
    "The system libraries the native link of an addon, an executable or an app needs, on every platform but `'wasm'` and `'wasi'`. Dependencies' flags add up.":
        "Biblioteki systemowe, których potrzebuje natywne linkowanie addonu, pliku wykonywalnego lub aplikacji, na każdej platformie poza `'wasm'` i `'wasi'`. Flagi zależności się sumują.",
    "Environment variables of the running module. A value may be a function of `(state, target)`, and the app's value wins over a dependency's.":
        'Zmienne środowiskowe działającego modułu. Wartość może być funkcją `(state, target)`, a wartość aplikacji ma pierwszeństwo przed wartością zależności.',
    "Data files bundled into the `.data` preload, as `{ 'src-dir': 'dest-dir' }`.":
        "Pliki danych dołączane do wstępnie wczytywanego pliku `.data`, na przykład `{ 'src-dir': 'dest-dir' }`.",
    '`.a` names left off the link line.': 'Nazwy `.a` pomijane w wierszu linkowania.',
    "On platform `'wasi'`, `env` and `data` are also the runtime contract of a `-bin` command's runner: data folders become `--dir` preopens, and `env` the guest's environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.":
        "Na platformie `'wasi'` `env` i `data` są też kontraktem wykonawczym programu uruchamiającego polecenie `-bin`: foldery danych stają się wstępnie otwartymi katalogami `--dir`, a `env` środowiskiem gościa, w którym `_CROSSBIND_DATA_PATH_` oznacza zamontowany `/data`.",
    'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).':
        'Jego najczęstsze zastosowanie, dostarczanie plików danych, ma własną stronę: [Pliki danych](/guide/data-files/).',
    App: 'Aplikacja',
    "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.":
        "`app()` w `extensions` opisuje aplikację (`target: { runtimeEnv: 'app' }`) swoimi opcjami: jej nazwę, identyfikator, ikonę i okno, linki, które ją otwierają, oraz powody, które podaje przy dostępie do urządzeń. [Ustawienia aplikacji](/reference/app/window/) wymieniają każdą opcję. `extensions` wymienia też pozostałe rozszerzenia aplikacji, każde wywołane ze swoimi opcjami, na przykład `updater({ url, publicKey })`.",
    'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.':
        'Opcja przekazana do `app()`, której nie odczytuje ani crossbind, ani żadne rozszerzenie wymienione w konfiguracji, zatrzymuje budowanie.',
    Export: 'Eksport',
    '`export` matters only when you publish a package: it describes what its users receive.':
        '`export` ma znaczenie tylko przy publikowaniu pakietu: opisuje, co otrzymują jego użytkownicy.',
    "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).":
        "`'cmake'` dla C i C++. Crate Rust zamiast tego ma na liście `rust({ crate: '.' })` w swoich `extensions` ([Publikowanie](/guide/publishing-a-library/#rust)).",
    'The `.a` basenames the build makes, one per entry.':
        'Nazwy bazowe plików `.a` tworzonych podczas budowania, po jednej na wpis.',
    'The include and library folder names inside `dist`.':
        'Nazwy folderów z plikami nagłówkowymi i bibliotekami wewnątrz `dist`.',
    "By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package's own config, for members that register themselves from static initializers and must never be dropped.":
        'Domyślnie w całości linkowane jest tylko wygenerowane archiwum mostu, a każde inne archiwum jest ograniczane do tego, czego sięga most. `true` linkuje każde archiwum w całości: w aplikacji to starszy układ; we własnej konfiguracji pakietu – dla elementów, które rejestrują się same ze statycznych inicjalizatorów i nigdy nie mogą zostać pominięte.',
    'A library of its own C++:': 'Biblioteka z własnym kodem C++:',
    'TypeScript output': 'Deklaracje TypeScript',
    "`'sync'` types the bindings as they are. `'promise'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).":
        "`'sync'` typuje bindingi takimi, jakie są. `'promise'` opakowuje każdy wygenerowany typ zwracany w `Promise<...>` dla aplikacji, która działa z `initNative({ useWorker: true })` lub innym asynchronicznym mostem, gdzie każde wywołanie rozstrzyga się później. Konstruktory w obu przypadkach pozostają typowane jako synchroniczne: pisz `await new X(...)`, co nic nie robi w synchronicznym środowisku uruchomieniowym, a jest potrzebne pod workerem ([TypeScript](/reference/js/typescript/)).",
    'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.':
        'Dla autorów pakietów: zapisuje jeden plik `.d.ts` dla publicznych plików nagłówkowych i konfiguruje `package.json`, aby importy `<pkg>/<any>.h` miały typy.',
    'The rest': 'Pozostałe opcje',
    "The endings of C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp)).":
        'Rozszerzenia nazw plików źródłowych C i C++; rozszerzenia plików nagłówkowych i modułów SWIG określa cpp ([wyżej](#cpp)).',
    'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.':
        'Nie ustawiaj tego tutaj: hooki budowania należą do pliku [crossbind.build.js](/reference/config/crossbind-build/), który jest scalany z tą konfiguracją.',
    'Overrides the check whether a target is enabled, which by default asks whether its output exists.':
        'Zastępuje sprawdzanie, czy cel jest włączony; domyślnie sprawdzane jest, czy istnieje jego wynik.',
    "The git tag a published package's source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package's own; a project that tags each release once writes `'v{version}'`. The tag must exist where the repository is public.":
        "Tag git, pod którym jest kod źródłowy opublikowanego pakietu, do którego prowadzą kroki ponownego linkowania biblioteki LGPL, w postaci `{repository}/tree/{tag}`. `{name}` i `{version}` są własnymi wartościami pakietu; projekt, który taguje każde wydanie raz, pisze `'v{version}'`. Tag musi istnieć tam, gdzie repozytorium jest publiczne.",
    'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).':
        'Własne polecenie WASI projektu jako polecenie npm: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` czyni `main()` z `src/native`, które buduje `crossbind build -p wasi -e wasi`, poleceniem npm `wordfreq-wasi`. Wymaga to `paths: { output: \'dist\' }` oraz, w `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Programy i WASI](/guide/executables/)).',
    'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).':
        'Ustawienia maszyny (runner, zespół Xcode, lokalny wasi-sdk) są w `~/.crossbind/config.json`, nigdy w konfiguracji projektu. Gdy ustawienie może zmienić więcej niż jedna warstwa, użyj najwyższej: zobacz [Punkty nadpisania](/reference/config/overrides/).',
    'Not in this file: runtime options': 'Nie w tym pliku: opcje czasu działania',
    '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:':
        '`useWorker: true` w `crossbind.config.js` nic nie robi. Opcje czasu działania trafiają do `initNative`:',
    'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).':
        'Wszystkie opcje opisuje strona [Runtime API](/reference/js/init-native/#options). Najbardziej zmieniają działanie te ze stron [Wątki i workery](/guide/threads/) i [Pliki](/guide/files/).',
};
