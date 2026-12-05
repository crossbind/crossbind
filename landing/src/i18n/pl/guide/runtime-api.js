// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in Polish, keyed by its English.
export default {
    'Runtime API': 'Runtime API',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) w całości: skąd pochodzi, wszystkie opcje, które przyjmuje, i moduł, który zwraca.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` uruchamia natywne środowisko uruchomieniowe i zwraca moduł. Eksportuje ją każdy wygenerowany moduł, a jedno wywołanie obsługuje wszystkie natywne importy aplikacji. Jej opcje to wybory na czas działania: `crossbind.config.js` do niej nie sięga, z wyjątkiem `env` z budowania.',
    'The 30-second model': 'Model w 30 sekund',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'Podczas budowania `crossbind build` (albo wtyczka bundlera) kompiluje kod natywny zgodnie z `crossbind.config.js`. W czasie działania aplikacja raz wywołuje `initNative()`; gdy zwrócony Promise się rozwiąże, każdy binding jest gotowy.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        'Importy nazwane mają wartość `null`, dopóki Promise się nie rozwiąże. Moduł zaimportowany po starcie środowiska jest udostępniany, gdy tylko się załaduje.',
    'Where it comes from': 'Skąd pochodzi',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        "Z wtyczką bundlera importuj ją z dowolnego pliku nagłówkowego, pliku `.rs`, crate'a `cargo:` lub pliku nagłówkowego `conan:`, który już importujesz: wszystkie eksportują tę samą funkcję. Pierwsze wywołanie uruchamia środowisko i udostępnia wszystkie zaimportowane moduły. Kolejne wywołania zwracają ten sam moduł i ignorują swoje opcje.",
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Bez bundlera zaimportuj zbudowany moduł ładujący z folderu wynikowego (`paths.output`, tutaj `dist`) i wywołaj jego domyślny eksport. Kompilacje dla Node.js i edge zapisują też dla każdego środowiska moduł ES, który eksportuje `initNative` i wszystkie udostępnione nazwy: `node/wasm.mjs`, `node/napi.mjs` i `edge/wasm.mjs`. Na zwykłej stronie znacznik `<script>` z modułem ładującym dla przeglądarki definiuje globalną funkcję `initNative`.',
    Options: 'Opcje',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'Środowiska wasm (przeglądarka, Node.js i edge) przyjmują te same opcje z różnymi wartościami domyślnymi. Środowisko ignoruje opcję, której nie potrzebuje.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Przeglądarka: uruchamia moduł w Web Workerze, więc każde wywołanie zwraca Promise ([tryb worker](#worker)). Wymaga tego OPFS.',
    '`true` where `Worker` exists, as in every browser':
        '`true` tam, gdzie istnieje `Worker`, czyli w każdej przeglądarce',
    'Browser, worker mode: the script the worker starts from.':
        'Przeglądarka, tryb worker: skrypt, od którego startuje worker.',
    'the loader script': 'skrypt modułu ładującego',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        'Przeglądarka: montuje Origin Private File System w `/opfs`, tylko wewnątrz workera. Zobacz [Pliki](/guide/filesystem/).',
    '`true` in an `mt` browser build, `false` in an `st` one':
        '`true` w kompilacji `mt` dla przeglądarki, `false` w kompilacji `st`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Zmienne środowiskowe natywnego procesu, scalane z tymi z budowania. `_CROSSBIND_DATA_PATH_` w wartości zamienia się w folder danych.',
    "the build's `env`": '`env` z budowania',
    'Receives each line the C++ writes to stdout.': 'Otrzymuje każdy wiersz, który kod C++ zapisuje na stdout.',
    '`console.debug` with a `wasm stdout:` prefix': '`console.debug` z prefiksem `wasm stdout:`',
    'Receives each line written to stderr.': 'Otrzymuje każdy wiersz zapisany na stderr.',
    '`console.error` with a `wasm stderr:` prefix': '`console.error` z prefiksem `wasm stderr:`',
    'Runs once the runtime is ready, before the promise resolves.':
        'Uruchamia się raz, gdy środowisko jest gotowe, zanim Promise się rozwiąże.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        'Tworzy instancję modułu, który już masz, zamiast pobierać plik `.wasm`. Wymagają tego środowiska edge; `dist/edge/wasm.mjs` przekazuje go za Ciebie.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Gdzie moduł ładujący znajduje swoje pliki `.wasm`, danych i workera: adres URL, ścieżka od katalogu głównego albo ścieżka względna wobec strony.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'baza bundlera; `/` na zwykłej stronie; folder modułu ładującego w środowisku Node.js',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        'Nazwy plików w `path`. Wtyczka bundlera ustawia je sama i ignoruje Twoje.',
    "the build's file names": 'nazwy plików z budowania',
    'Function options do not cross into a worker': 'Opcje funkcyjne nie przechodzą do workera',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Z `useWorker: true` opcje `logHandler`, `errorHandler`, `onRuntimeInitialized` i `getWasmFunction` są ignorowane: funkcji nie można wysłać do workera, więc worker zapisuje logi z domyślnymi prefiksami. Przekaż `useWorker: false`, gdy ich potrzebujesz.',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Addon Node-API (`-e node` na platformie desktopowej) przyjmuje trzy opcje:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Zmienne środowiskowe. Wartość przekazana tutaj zastępuje wartość z procesu; wartość z budowania nigdy tego nie robi.',
    'Where the addon is.': 'Gdzie jest addon.',
    'next to the loader, or in its platform package': 'obok modułu ładującego albo w jego pakiecie platformy',
    'The data folder. It cannot change once the addon has started.':
        'Folder danych. Nie można go zmienić po starcie addonu.',
    '`data/` next to the loader': '`data/` obok modułu ładującego',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'We frameworku React Native `initNative()` nie przyjmuje opcji; obowiązuje `env` z budowania.',
    'The module': 'Moduł',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'Obietnica zwraca moduł: udostępnione klasy, funkcje, typy wyliczeniowe i stałe (te same wartości, które dostają importy nazwane) oraz te funkcje pomocnicze:',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Zwraca udostępniony `std::vector` jako tablicę. Każde środowisko.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Zwraca tablicę jako udostępniony wektor; przyjmuje klasę albo jej nazwę. Każde środowisko.',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'Wirtualny system plików Emscripten, w pamięci na brzegu sieci. Tylko kompilacje wasm: przeglądarka, Node.js i edge.',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        'Plik jako `Uint8Array`; rekurencyjna lista `[{ path, size }]`. Kompilacje wasm dla przeglądarki i Node.js.',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'Punkty montowania OPFS i w pamięci oraz pliki wybrane przez użytkownika; zobacz [Pliki](/guide/filesystem/). Tylko przeglądarka.',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Tam, gdzie kod C++ przyjmuje `std::vector`, zwykła tablica jest konwertowana przy każdym wywołaniu w trybie worker. W pozostałych przypadkach konwersja dotyczy tylko funkcji i konstruktorów, więc metodzie przekaż `toVector(...)`.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Moduł, który udostępnia wskaźnik, eksportuje też funkcje pomocnicze wskaźników (`cstring`, `allocBuffer`, `readBuffer` i pozostałe); zobacz [C++](/guide/bindings/#pointers). Każdy moduł pliku nagłówkowego eksportuje też `AllSymbols`, czyli sam uruchomiony moduł; jego import udostępnia wszystkie funkcje tego pliku nagłówkowego.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        'Wyjątek C++ rzucony przez wywołanie trafia do kodu JavaScript jako `Error`; zobacz [Wyjątki](/guide/bindings/#exceptions).',
    'Worker mode': 'Tryb worker',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'W przeglądarce moduł działa w Web Workerze, chyba że przekażesz `useWorker: false`. Wtedy każde wywołanie, każde `new` i każda odczytywana wartość, łącznie ze stałymi i polami, zwraca Promise:',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'Wywołanie zwraca',
    'the value': 'wartość',
    'a promise of it': 'Promise tej wartości',
    '`new X(...)` returns': '`new X(...)` zwraca',
    'the instance': 'instancję',
    'a promise: write `await new X(...)`': 'Promise: pisz `await new X(...)`',
    'A returned `std::vector`': 'Zwracany `std::vector`',
    'a vector object': 'obiekt wektora',
    'a plain array': 'zwykłą tablicę',
    'A JavaScript function passed to C++': 'Funkcja JavaScript przekazana do kodu C++',
    works: 'działa',
    'cannot cross into the worker': 'nie może przejść do workera',
    'Function options of `initNative`': 'Opcje funkcyjne `initNative`',
    apply: 'obowiązują',
    ignored: 'są ignorowane',
    'A path under `/opfs`': 'Ścieżka w `/opfs`',
    throws: 'rzuca błąd',
    'works while `fs.opfs` is on and the browser supports OPFS':
        'działa, gdy `fs.opfs` jest włączone, a przeglądarka obsługuje OPFS',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "Ustaw `dts: 'promise'` w `crossbind.config.js`, aby wygenerowane typy też zwracały Promise.",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()` zatrzymuje workera, a wywołania, na które jeszcze nie odpowiedział, są odrzucane z błędem `AbortError`: tak strona zatrzymuje wywołanie, które wciąż trwa. Następne `initNative()` uruchamia nowego workera.',
    'Logging and environment': 'Logi i środowisko',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Domyślnie wiersze stdout trafiają do `console.debug`, a wiersze stderr do `console.error`, z prefiksami `wasm stdout:` i `wasm stderr:`. Aby przekazać je do własnego loggera, zostaw moduł w wątku strony:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Wartości `env` w czasie działania to ciągi znaków, scalane z `env`, które budowanie deklaruje w `targetSpecs` ([Pliki danych](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` w wartości zamienia się w folder danych: `/crossbind` w przeglądarce i na brzegu sieci, `data/` obok modułu ładującego w środowisku Node.js.',
    'Object lifetime': 'Cykl życia obiektów',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        'Obiekt C++ jest zwalniany, gdy mechanizm odśmiecania pamięci (garbage collector) odzyska jego uchwyt, w chwili, na którą nie masz wpływu. Dotyczy to przeglądarki, środowiska Node.js i frameworka React Native od wersji 0.88. `.delete()` zwalnia go od razu: wywołuj tę metodę, gdy obiekt trzyma plik, gniazdo sieciowe lub dużo pamięci, oraz dla obiektów tworzonych w pętli. We frameworku React Native przed wersją 0.88 `.delete()` jest jedynym sposobem.',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        'Obiekt lub pamięć, które biblioteka zwraca przez surowy wskaźnik, należą do biblioteki: zwolnij je funkcją tej biblioteki.',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'W kompilacjach wasm dla przeglądarki i Node.js `initNative.terminate()` porzuca moduł (a w trybie worker zatrzymuje workera), więc następne `initNative()` uruchamia nowy. Addonu Node-API nie można wyładować: następne wywołanie zwraca ten sam moduł z nienaruszonym stanem natywnym.',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind zapisuje deklaracje dla każdego natywnego importu w `.crossbind/types/`, `.crossbind/rust-crates/types/` i `.crossbind/conan/types/`. Zainstaluj wspólną konfigurację i rozszerz ją raz (TypeScript 5.5 lub nowszy):',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "Z pliku nagłówkowego C++ klasy dostają typowane konstruktory, pola i metody; pozostałe nazwy mają typ `any`, a `initNative` zwraca `Promise<unknown>`. W trybie worker ustaw `dts: 'promise'`, aby każdy wygenerowany typ zwracany był `Promise`. Konstruktory pozostają typowane jako synchroniczne, bo TypeScript nie ma asynchronicznych konstruktorów: i tak pisz `await new X()`.",
    'Common pitfalls': 'Częste pułapki',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` w `crossbind.config.js` nic nie robi: opcje czasu działania trafiają do `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` w przeglądarce zwykle oznacza `new X()`, na którego Promise nikt nie zaczekał.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function` (albo `crossbind: GDALVersionInfo is not bound in the native module` w workerze): funkcja z pliku nagłówkowego zależności, do której sięgasz tylko przez moduł, też wymaga importu nazwanego; zobacz [Co udostępnia plik nagłówkowy biblioteki](/guide/bindings/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Montowanie `/opfs/...` z wątku strony rzuca błąd, podobnie jak każda ścieżka `/opfs`, gdy `fs.opfs` jest wyłączone.',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` działa na serwerze deweloperskim, ale nie działa w produkcji, gdy serwer nie wysyła nagłówków COOP/COEP; zobacz [Wątki i workery](/guide/threading/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Środowiska edge nie mają Web Workerów: nie ma `useWorker`, OPFS ani `mt`.',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        'Pełna dokumentacja: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) i [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).',
};
