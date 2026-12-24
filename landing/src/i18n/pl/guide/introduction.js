// The guide's "Introduction" page (src/guide/pages/introduction.js) in Polish, keyed by its English.
export default {
    Introduction: 'Wprowadzenie',
    'What crossbind does, what one import buys you, and where the output runs.':
        'Co robi crossbind, co daje jeden import i gdzie działa wynik budowania.',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind kompiluje kod C++ i Rust do WebAssembly, addonów Node-API oraz natywnych bibliotek dla systemów iOS i Android, a potem przekazuje je do kodu JavaScript jako zwykły moduł. Importujesz plik nagłówkowy, a bindingi są generowane na jego podstawie. Z tych samych źródeł powstają też aplikacje wokół Twojej strony oraz programy, które obywają się bez kodu JavaScript.',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        'Bez kodu sklejającego i bez drugiego systemu budowania. Wszystko, co deklaruje plik nagłówkowy (funkcje, klasy, dziedziczenie, przeciążenia, wektory, mapy, typy wyliczeniowe), pojawia się w kodzie JavaScript pod tymi samymi nazwami.',
    'One import, no glue': 'Jeden import, bez kodu sklejającego',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        'Umieść kod C++ w `src/native` i zaimportuj plik nagłówkowy w kodzie JavaScript. Wywołaj raz `initNative()`; gdy się zakończy, wszystko, co deklaruje plik nagłówkowy, można wywoływać. W przeglądarce moduł domyślnie działa w Web Workerze, więc wywołania zwracają obiekty Promise.',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust działa tak samo: zaimportuj plik `.rs` aplikacji albo crate z rejestru crates.io z prefiksem `cargo:`. Zobacz stronę [Rust](/guide/rust/).',
    'Libraries you do not have to build': 'Biblioteki, których nie musisz budować',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 bibliotek C i C++ jest dostarczanych w gotowej postaci jako `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ i inne, zbudowane z kodu źródłowego ich projektów w przypiętych wersjach. Zainstaluj wariant dla swojej platformy i zaimportuj jego plik nagłówkowy; kompilowany jest tylko Twój własny kod, bindingi i końcowe linkowanie.',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        'Jedno `initNative()` obejmuje wszystkie importowane pliki nagłówkowe. Więcej na stronie [Gotowe biblioteki](/guide/prebuilt-libraries/); wszystkie biblioteki są wymienione w sekcji [Biblioteki](/extensions/#libraries).',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        'Ten sam import obsługuje dwa rejestry: crate Rust z rejestru [crates.io](/guide/crates-io/) z prefiksem `cargo:` oraz pakiet C lub C++ z rejestru [ConanCenter](/guide/conan/) z prefiksem `conan:`.',
    'Where the output runs': 'Gdzie działa wynik',
    'What is produced': 'Co powstaje',
    '[Browser](/guide/browser/)': '[Przeglądarka](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler':
        'WebAssembly i moduł ładujący JavaScript, przez bundler',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly albo natywny addon Node-API',
    '[Edge](/guide/edge/)': '[Edge](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        'WebAssembly dla platformy Cloudflare Workers albo komponent `wasi:http`',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'Addon Node-API ładowany w procesie głównym',
    '[Apps](/guide/apps/)': '[Aplikacje](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page':
        'Aplikacja dla systemów macOS, Linux, Windows, iOS lub Android wokół Twojej strony',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': 'Natywny kod dla systemów iOS i Android przez JSI, bez wasm',
    '[Executables](/guide/executables/)': '[Programy](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command':
        'Natywne programy dla systemów macOS, Linux i Windows albo polecenie WASI',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        'Twój kod JavaScript jest taki sam na wszystkich tych platformach; zmienia się tylko platforma docelowa budowania. Programy i komponenty `wasi:http` działają bez hosta JavaScript.',
    'What ends up in your bundle': 'Co trafia do bundla',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        'Linkowany jest tylko kod, do którego sięgają importowane pliki nagłówkowe: dwie funkcje dużej biblioteki kosztują tyle co te dwie funkcje, a nie cała biblioteka. Wyjątkiem jest Android: jego kompilacje linkują całe archiwa.',
    'What you can tune: [Performance and size](/guide/performance/).':
        'Co można dostroić: [Wydajność i rozmiar](/guide/performance/).',
    'Two ways to use it': 'Dwa sposoby użycia',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**Pisz kod C++ lub Rust samodzielnie.** Własne źródła w `src/native`, importowane przez plik nagłówkowy. Najlepsze, gdy praca należy do strony natywnej: cały potok w jednym wywołaniu.',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**Wywołuj gotową bibliotekę z kodu JavaScript.** Zaimportuj plik nagłówkowy pakietu i wywołuj jego funkcje. Najszybszy start.',
    'Both use the same `initNative()` and mix freely in one project.':
        'Oba sposoby korzystają z tego samego `initNative()` i można je dowolnie łączyć w jednym projekcie.',
    'Build time and run time': 'Czas budowania i czas działania',
    'Two files and one call set crossbind up, each read at its own time:':
        'Dwa pliki i jedno wywołanie konfigurują crossbind, a każde z nich jest odczytywane w swoim czasie:',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`, odczytywany podczas budowania przez `crossbind build` i wtyczkę Twojego bundlera: co budować, dla jakich platform i z jakimi rozszerzeniami. Ma go każdy projekt: [crossbind.config.js](/reference/config/crossbind-config/).',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`, wywoływana, gdy działa Twoja aplikacja: worker, pliki i środowisko, z którymi startuje moduł. Wywołuje ją każda aplikacja: [initNative()](/reference/js/init-native/).',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`, odczytywany podczas budowania, tylko w pakiecie, który opakowuje bibliotekę C lub C++: [Przepisy bibliotek](/reference/extension-api/libraries/).',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "Opcja trafia tam, gdzie jest odczytywana: `useWorker: true` w `crossbind.config.js` nic nie robi, bo to opcja `initNative()`. A `useWorker` i `threading: 'mt'` to osobne wybory: worker bez wątków albo wątki bez workera.",
    'Why crossbind': 'Dlaczego crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        'Pod importem pliku nagłówkowego crossbind dystrybuuje natywne biblioteki dla środowisk uruchomieniowych JavaScript: wersjonowane pakiety, pliki binarne dla każdej platformy docelowej, ich zależności, przepisy budowania i adaptery środowisk uruchomieniowych.',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**Dystrybucja według platformy docelowej.** Jedna rodzina pakietów zawiera warianty WebAssembly, iOS, Android, desktopowe i WASI, a każda kompilacja bierze tylko wariant dla swojej platformy.',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**Rozwiązywanie zależności natywnych.** Pakiety deklarują swoje natywne zależności, więc są budowane i linkowane we właściwej kolejności.',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**Powtarzalny kontrakt pakietu.** Przepisy bibliotek przypinają wersje projektów źródłowych, skróty kodu źródłowego i licencje.',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**Bez ręcznie pisanego kodu sklejającego.** Funkcje, klasy, typy wyliczeniowe, kontenery i typy biblioteki standardowej są udostępniane w kodzie JavaScript na podstawie pliku nagłówkowego, który już masz.',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ i Rust.** Importuj w ten sam sposób własne źródła, crate `cargo:` albo pakiet natywny.',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**Własne integracje i biblioteki.** Wtyczki bundlerów budują ponownie tylko to, co się zmieniło, a gotowe biblioteki dostarczają GDAL, SQLite, OpenSSL, GEOS, PROJ i inne.',
    'When you may not need it': 'Kiedy może nie być potrzebny',
    'A narrower problem may have a simpler answer:': 'Węższy problem może mieć prostsze rozwiązanie:',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        'Projekt Node.js, którego pakiety Node-API już robią to, czego potrzebuje, może je zachować: samo istnienie biblioteki crossbind nie jest powodem, by je zastąpić.',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'Aplikacja Electron może pozostać przy frameworku Electron i używać kodu C++ przez crossbind jako addonu Node-API w swoim procesie głównym ([Electron](/guide/electron/)). Aplikacja crossbind uruchamia swoją stronę w systemowym komponencie WebView, bez środowiska Node.js.',
    'A small C module for the browser alone may need only Emscripten.':
        'Małemu modułowi C tylko dla przeglądarki może wystarczyć Emscripten.',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        'Usługa wywoływana przez Twoją aplikację może być prostsza niż dostarczanie dużej biblioteki natywnej do każdego klienta.',
    'Limits worth knowing': 'Ograniczenia, które warto znać',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        'OPFS w przeglądarce wymaga `useWorker: true`: przeglądarki dają synchroniczny dostęp do plików tylko w workerach.',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "Wielowątkowe kompilacje dla przeglądarki (`runtime: 'mt'`) wymagają nagłówków COOP/COEP w środowisku produkcyjnym. Pula wątków ma domyślnie dwa workery; jej rozmiar można skonfigurować.",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Środowiska edge, takie jak Cloudflare Workers, działają jednowątkowo z systemem plików w pamięci: bez workerów i bez OPFS.',
    'Android builds link whole archives: unused code is not dropped there.':
        'Kompilacje dla systemu Android linkują całe archiwa: nieużywany kod nie jest tam usuwany.',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'Kompilacje dla systemów iOS i macOS wymagają środowiska Xcode na komputerze Mac, a iOS także narzędzia CocoaPods. Rust dla tych platform wymaga lokalnego narzędzia cargo. Polecenia WASI wymagają narzędzia wasmtime w PATH.',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'crossbind nie daje ogólnej gwarancji wydajności: szybkość zależy od obciążenia, środowiska uruchomieniowego i danych, które przekraczają granicę kodu natywnego, a ręcznie napisana pętla w kodzie JavaScript kompilowanym przez JIT może dorównać temu samemu algorytmowi w Wasm. [Opublikowane porównania](/compare/) podają metodę i surowe wyniki.',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 jest w fazie beta: wersje przedpremierowe nie mają gwarancji zgodności aż do pierwszej stabilnej wersji.',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        'Każda opcja i wartość domyślna jest opisana na stronach [Konfiguracja](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) i [CLI](/reference/cli/).',
    'Where to next': 'Co dalej',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[Szybki start](/guide/quick-start/): od pustego folderu do działającej aplikacji.',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[Samouczek](/tutorial/): krótkie kroki, które działają w przeglądarce, bez instalowania czegokolwiek.',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.':
        '[C++](/guide/cpp/): zasady, których przestrzegają pliki nagłówkowe, i tabela typów.',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[Rozwiązywanie problemów](/guide/troubleshooting/): najczęstsze błędy i ich rozwiązania.',
    Guide: 'Przewodnik',
    Platform: 'Platforma',
};
