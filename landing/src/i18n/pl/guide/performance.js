// The guide's "Performance and size" page (src/guide/pages/performance.js) in Polish, keyed by its English.
export default {
    'Performance and size': 'Wydajność i rozmiar',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'Co trafia do pliku binarnego crossbind, domyślne ustawienia budowania, flagi, które można bezpiecznie zmieniać, i jak mierzyć szybkość.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'Każde budowanie linkuje tylko to, do czego sięgają Twoje importy, i kompiluje z flagami produkcyjnymi. Większość aplikacji nie potrzebuje żadnego z poniższych ustawień, a kod natywny jest szybszy tylko tam, gdzie tak pokazuje pomiar.',
    'What ends up in the binary': 'Co trafia do pliku binarnego',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'Biblioteki są linkowane statycznie, więc dostarczane są tylko części, do których sięgają Twoje bindingi. Kompilacje release są kompilowane z `-O3`; serwery deweloperskie serwują kompilacje debug, więc rozmiar i szybkość mierz na kompilacji produkcyjnej.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        'To bindingi decydują, co jest osiągalne. Z pliku nagłówkowego zależności udostępniane jest tylko to, co importujesz ([C++](/guide/cpp/#imports)), a kod biblioteki, do którego nie sięga nic z importowanych elementów, zostaje pominięty:',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require` i samo `import 'x.h'` udostępniają cały plik nagłówkowy. W demonstracjach bibliotek w tej witrynie (2.0.0-beta.63) udostępnienie tylko importowanych funkcji zmniejszyło plik wasm biblioteki GEOS o 47%, OpenSSL o 40%, zlib o 11%, a GDAL o 4%.",
    'Android ships libraries whole': 'W systemie Android biblioteki trafiają w całości',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind buduje biblioteki dla systemu Android jako biblioteki współdzielone (`.so`), które zachowują wszystko, co eksportują: w systemie Android importowanie mniejszej liczby funkcji zmniejsza bindingi, a nie biblioteki.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'Dwie kolejne rzeczy zwiększają to, co trafia do aplikacji: zadeklarowane [pliki danych](/guide/data-files/) oraz `export.wholeArchive: true`, które linkuje każde archiwum w całości (dla bibliotek, których elementy rejestrują się same w statycznych inicjalizatorach).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        '[Aplikacja](/guide/apps/) nie zawiera silnika przeglądarki. Przykładowa aplikacja ma 6,7 MB na komputerze Mac z procesorem arm64 i 1,8 MB po skompresowaniu, z czego 6 MB zajmuje Hermes, silnik JavaScript, w którym działają bindingi; pierwszy natywny wynik pokazuje 0,34 s po uruchomieniu na komputerze Mac z czipem z serii M. Jej plik wykonywalny dla systemu Windows ma 4,6 MB na x64, aplikacja iOS 4,7 MB, a pakiet APK dla systemu Android w wersji release 14,8 MB z obydwoma ABI, z których sklep Google Play dostarcza jedno. Pominięcie wszystkich domyślnych rozszerzeń, które ma zwykła aplikacja, oszczędziło 0,22 MB z 12,82 MB w systemie macOS i 0,23 MB z 5,20 MB w systemie Linux.',
    'Speed: measure, do not assume': 'Szybkość: mierz, nie zakładaj',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'Kod natywny nie jest automatycznie szybszy niż JavaScript. Każde wywołanie konwertuje argumenty i wyniki, a w przypadku małej funkcji może to kosztować więcej niż sama praca. Koszt wywołania zależy od tego, co przekracza granicę. Pomiary w środowisku Node.js na komputerze Mac z czipem z serii M:',
    Call: 'Wywołanie',
    wasm: 'wasm',
    'Node-API addon': 'Addon Node-API',
    'returns a short `std::string`': 'zwraca krótki `std::string`',
    'about 160 ns': 'około 160 ns',
    'about 70 ns': 'około 70 ns',
    'takes a short `std::string`': 'przyjmuje krótki `std::string`',
    'about 155 ns': 'około 155 ns',
    'about 85 ns': 'około 85 ns',
    'takes a `const char*`': 'przyjmuje `const char*`',
    'about 0.33 µs': 'około 0,33 µs',
    'about 1.2 µs': 'około 1,2 µs',
    'calls back into JavaScript': 'wywołuje zwrotnie kod JavaScript',
    'about 0.5 µs': 'około 0,5 µs',
    'about 2.1 µs': 'około 2,1 µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        'W zadaniach obliczeniowych wygrywało raz jedno, raz drugie. Zanim przeniesiesz pracę do kodu natywnego:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**Zmierz rzeczywiste obciążenie**, porównując je z alternatywnym kodem JavaScript, na reprezentatywnych danych wejściowych i kompilacji produkcyjnej.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**Trzymaj pętle po stronie natywnej.** Jedno wywołanie, które uruchamia cały potok, przekracza granicę raz; wywołanie dla każdego elementu przekracza ją za każdym razem.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**Uwzględnij przeskok do workera.** W przeglądarce `useWorker` jest domyślnie włączone, więc każde wywołanie to także komunikat do workera modułu i z powrotem ([Runtime API](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**Profiluj narzędziami przeglądarki:** karta „Performance” pokazuje czas spędzony w kodzie JavaScript i wasm, karta „Memory” stertę, a Lighthouse pobieranie, które wlicza się do metryk ładowania strony.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        'Aby zobaczyć, na co idzie czas, karta „Performance” przeglądarki dzieli przebieg między JavaScript i wasm, a jej karta „Memory” pokazuje, jak sterta przydziela pamięć. Lighthouse wlicza pobieranie pliku wasm do pierwszego renderowania strony.',
    'The defaults': 'Ustawienia domyślne',
    'Every wasm build gets these. If the app works, leave them.':
        'Dostaje je każda kompilacja wasm. Jeśli aplikacja działa, zostaw je.',
    'An `-O` flag of your own comes later and replaces it.': 'Własna flaga `-O` jest dodawana później i ją zastępuje.',
    '`-O3` in release builds, none in debug': '`-O3` w kompilacjach release, brak w debug',
    'On in every wasm build.': 'Włączone w każdej kompilacji wasm.',
    'A C++ throw reaches JavaScript as an `Error`.': 'Wyjątek rzucony w C++ trafia do kodu JavaScript jako `Error`.',
    "Starts at Emscripten's initial size and grows on demand.":
        'Zaczyna od początkowego rozmiaru narzędzia Emscripten i rośnie w razie potrzeby.',
    'A fixed size with no guard page.': 'Stały rozmiar bez strony ochronnej.',
    '64 KB, or 1 MB when the link includes Rust': '64 KB albo 1 MB, gdy linkowanie obejmuje kod Rust',
    'At most two pthread workers; asking for more aborts.':
        'Najwyżej dwa workery pthread; prośba o więcej przerywa działanie.',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`, pula `Math.min(navigator.hardwareConcurrency || 1, 2)` workerów, `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': 'Zwiększ ją przy `Cannot enlarge function table`.',
    '`m.FS`, OPFS and data files rely on them.': 'Opierają się na nich `m.FS`, OPFS i pliki danych.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '`FORCE_FILESYSTEM=1` w każdej kompilacji, `WASMFS` w kompilacjach dla przeglądarki i Node.js',
    'The module runs under a strict Content Security Policy.':
        'Moduł działa pod restrykcyjną polityką Content Security Policy.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        'Potrzebują tego ciągi znaków przekraczające granicę w przeglądarce Firefox i silniku WebKit.',
    'Safe overrides': 'Bezpieczne nadpisania',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Flagi Emscripten trafiają do `binary.emccFlags` wpisu `targetSpecs`. Filtruj wpis po `platform`, `arch`, `runtime`, `buildType` lub `runtimeEnv`, aby flaga trafiała tylko do kompilacji, które jej potrzebują.',
    'Flags worth changing, and when:': 'Flagi, które warto zmieniać, i kiedy:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'Start przydziela dużo pamięci, na przykład na model lub duży zbiór danych, i widać przerwy podczas wzrostu sterty.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'Kod C++ używa dużych tablic lokalnych lub głębokiej rekurencji. W kompilacji release przepełnienie jest ciche: późniejsze, niezwiązane wywołania kończą się błędem `unreachable` lub `memory access out of bounds`. Dodaj `-sSTACK_OVERFLOW_CHECK=2`, aby znaleźć funkcję.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'Kompilacja `mt` wymiernie skaluje się powyżej dwóch wątków. Tryb ścisły 1 ostrzega i powiększa pulę zamiast przerywać działanie.',
    'A run fails with `Cannot enlarge function table`.': 'Przebieg kończy się błędem `Cannot enlarge function table`.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "Sterta wasm32 nie może przekroczyć 4 GB. Aby mieć więcej, buduj `wasm64`: `crossbind build -a wasm64` (zwykłe budowanie go pomija) albo `target: { arch: 'wasm64' }` z wtyczką bundlera. Wszystkie flagi ustawiane przez crossbind są na stronie [Punkty nadpisania](/reference/config/overrides/#defaults-reference).",
    'What to leave alone': 'Czego nie ruszać',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '`-Os` lub `-Oz` dla mniejszego pliku: flaga `-O` w `emccFlags` występuje po domyślnej `-O3` i ją zastępuje, zamieniając szybkość na rozmiar. Zanim ją zostawisz, zmierz oba warianty na własnym pliku binarnym: w demo biblioteki GDAL `-Oz` zmniejszyła plik wasm o 1,5%, a to, co wysyła brotli, o 0,1%, bo biblioteki są już skompilowane, a flaga wpływa tylko na linkowanie.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        'Wyłączanie `ALLOW_MEMORY_GROWTH` dla przewidywalnego przydziału pamięci: pierwszy przydział poza początkową stertą kończy się wtedy brakiem pamięci, zamiast ją powiększyć.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        'Pula 32 wątków pthread dla równoległości: każdy wątek pthread to Web Worker z własnym startem, środowiskiem uruchomieniowym i stosem (wspólna jest tylko sterta), więc powiększaj pulę tylko tak bardzo, jak pomiar pokazuje skalowanie pracy.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        'Flagi, które walczą z ustawieniami domyślnymi: moduł ładujący, `m.FS`, OPFS i pliki danych zależą od `MODULARIZE`, `WASMFS` i `FORCE_FILESYSTEM`; strony z restrykcyjnym CSP od `DYNAMIC_EXECUTION=0`; a błędy C++ w kodzie JavaScript od `-fwasm-exceptions` (biblioteka standardowa rzuca wyjątki, nawet gdy Twój kod tego nie robi).',
    Apps: 'Aplikacje',
};
