// The reference's "Runtime API" page (src/reference/pages/js/init-native.js) in Polish, keyed by its English.
export default {
    'initNative()': 'initNative()',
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
    'Without a bundler, import the built loader from the output folder (`outDir`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Bez bundlera zaimportuj zbudowany moduł ładujący z folderu wynikowego (`outDir`, tutaj `dist`) i wywołaj jego domyślny eksport. Kompilacje dla Node.js i edge zapisują też dla każdego środowiska moduł ES, który eksportuje `initNative` i wszystkie udostępnione nazwy: `node/wasm.mjs`, `node/napi.mjs` i `edge/wasm.mjs`. Na zwykłej stronie znacznik `<script>` z modułem ładującym dla przeglądarki definiuje globalną funkcję `initNative`.',
    'A package publishes them under paths of its own, and a standalone package as its root:':
        'Pakiet publikuje je pod własnymi ścieżkami, a pakiet samodzielny (standalone) jako swój główny moduł:',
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
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/files/). It works in Chrome 86, Firefox 111 and Safari 15.2 and later. An `st` build needs [`-sJSPI`](/reference/bindings/cpp/#jspi) for it.':
        'Przeglądarka: montuje Origin Private File System w `/opfs`, tylko wewnątrz workera. Zobacz [Pliki](/guide/files/). Działa w przeglądarkach Chrome 86, Firefox 111 i Safari 15.2 oraz nowszych. Kompilacja `st` wymaga do tego [`-sJSPI`](/reference/bindings/cpp/#jspi).',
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
    'File names under `path`. A bundler plugin sets them itself and ignores yours. A full address, `https:` or `blob:`, or a root path is used as it is, so a file can come from another host or from `URL.createObjectURL()`.':
        'Nazwy plików w `path`. Wtyczka bundlera ustawia je sama i ignoruje Twoje. Pełny adres, `https:` lub `blob:`, albo ścieżka od katalogu głównego jest używana bez zmian, więc plik może pochodzić z innego hosta lub z `URL.createObjectURL()`.',
    "the build's file names": 'nazwy plików z budowania',
    'Function options do not cross into a worker': 'Opcje funkcyjne nie przechodzą do workera',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Z `useWorker: true` opcje `logHandler`, `errorHandler`, `onRuntimeInitialized` i `getWasmFunction` są ignorowane: funkcji nie można wysłać do workera, więc worker zapisuje logi z domyślnymi prefiksami. Przekaż `useWorker: false`, gdy ich potrzebujesz.',
    'A Node-API addon (`-o node-addon` on a desktop platform) takes three options:':
        'Addon Node-API (`-o node-addon` na platformie desktopowej) przyjmuje trzy opcje:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Zmienne środowiskowe. Wartość przekazana tutaj zastępuje wartość z procesu; wartość z budowania nigdy tego nie robi.',
    'Where the addon is.': 'Gdzie jest addon.',
    'next to the loader, or in its platform package': 'obok modułu ładującego albo w jego pakiecie platformy',
    'The data folder. It cannot change once the addon has started.':
        'Folder danych. Nie można go zmienić po starcie addonu.',
    '`data/` next to the loader': '`data/` obok modułu ładującego',
    'It has no Emscripten runtime: no worker, virtual file system or log redirection. Its module holds the bound classes and functions, with `toArray` and `toVector`.':
        'Nie ma środowiska uruchomieniowego Emscripten: nie ma workera, wirtualnego systemu plików ani przekierowania logów. Jego moduł zawiera udostępnione klasy i funkcje oraz `toArray` i `toVector`.',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'We frameworku React Native `initNative()` nie przyjmuje opcji; obowiązuje `env` z budowania.',
    'The module': 'Moduł',
    'The promise resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with the helpers of [Module](/reference/js/module/).':
        'Promise zwraca moduł: udostępnione klasy, funkcje, typy wyliczeniowe i stałe, te same wartości, które dostają importy nazwane, wraz z funkcjami pomocniczymi opisanymi w sekcji [Moduł](/reference/js/module/).',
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
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too. With [`-sJSPI`](/reference/bindings/cpp/#jspi), every call returns a promise without a worker as well, and the types say so by themselves.":
        "Ustaw `dts: 'promise'` w `crossbind.config.js`, aby wygenerowane typy też zwracały Promise. Z [`-sJSPI`](/reference/bindings/cpp/#jspi) każde wywołanie zwraca Promise także bez workera, a typy same to pokazują.",
    'Stopping the module': 'Zatrzymywanie modułu',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'W kompilacjach wasm dla przeglądarki i Node.js `initNative.terminate()` porzuca moduł (a w trybie worker zatrzymuje workera), więc następne `initNative()` uruchamia nowy. Addonu Node-API nie można wyładować: następne wywołanie zwraca ten sam moduł z nienaruszonym stanem natywnym.',
    'In worker mode it stops the worker. Every call the worker has not answered rejects with an `AbortError`, and so does an `initNative()` that is still starting; a call made later on the old module, or on an object it handed out, rejects the same way. That is how a page stops a call that is still running. Nothing of the old worker carries over: open the data again.':
        'W trybie worker zatrzymuje workera. Każde wywołanie, na które worker nie odpowiedział, jest odrzucane z `AbortError`, podobnie jak `initNative()`, które jeszcze się uruchamia; wywołanie wykonane później na starym module lub na obiekcie, który on wydał, jest odrzucane w ten sam sposób. W ten sposób strona zatrzymuje wywołanie, które wciąż trwa. Nic ze starego workera nie przechodzi dalej: otwórz dane ponownie.',
    "The browser decides when the worker's code stops. Chromium lets the call the worker is in run for about two seconds more, so a shorter job still finishes and writes its output, although its call has rejected. What the stopped call wrote stays in the file system, a half-written output included: remove it before the job runs again.":
        'O tym, kiedy zatrzymuje się kod workera, decyduje przeglądarka. Chromium pozwala wywołaniu, które wykonuje worker, działać jeszcze przez około dwie sekundy, więc krótsze zadanie nadal się kończy i zapisuje swój wynik, mimo że jego wywołanie zostało odrzucone. To, co zapisało zatrzymane wywołanie, pozostaje w systemie plików, łącznie z częściowo zapisanym wynikiem: usuń go przed ponownym uruchomieniem zadania.',
    'Without a worker there is nothing to stop: a call holds the thread it was made on until it returns, on the page thread and in a Node-API addon alike.':
        'Bez workera nie ma czego zatrzymywać: wywołanie zajmuje wątek, w którym je wykonano, aż do powrotu, zarówno w wątku strony, jak i w addonie Node-API.',
    'Logging and environment': 'Logi i środowisko',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Domyślnie wiersze stdout trafiają do `console.debug`, a wiersze stderr do `console.error`, z prefiksami `wasm stdout:` i `wasm stderr:`. Aby przekazać je do własnego loggera, zostaw moduł w wątku strony:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `data` ([Data files](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Wartości `env` w czasie działania to ciągi znaków, scalane z `env`, które budowanie deklaruje w `data` ([Pliki danych](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` w wartości zamienia się w folder danych: `/crossbind` w przeglądarce i na brzegu sieci, `data/` obok modułu ładującego w środowisku Node.js.',
    'Object lifetime': 'Cykl życia obiektów',
    'When the objects a module hands out are freed, and when to call `.delete()`: see [Object lifetime](/guide/object-lifetime/).':
        'Kiedy zwalniane są obiekty wydawane przez moduł i kiedy wywołać `.delete()`: zobacz [Cykl życia obiektów](/guide/object-lifetime/).',
    TypeScript: 'TypeScript',
    'crossbind writes a `.d.ts` for every native import: see [TypeScript](/reference/js/typescript/).':
        'crossbind zapisuje plik `.d.ts` dla każdego natywnego importu: zobacz [TypeScript](/reference/js/typescript/).',
    'Common pitfalls': 'Częste pułapki',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` w `crossbind.config.js` nic nie robi: opcje czasu działania trafiają do `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` w przeglądarce zwykle oznacza `new X()`, na którego Promise nikt nie zaczekał.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/cpp/#imports).":
        '`m.GDALVersionInfo is not a function` (albo `crossbind: GDALVersionInfo is not bound in the native module` w workerze): funkcja z pliku nagłówkowego zależności, do której sięgasz tylko przez moduł, też wymaga importu nazwanego; zobacz [Co udostępnia plik nagłówkowy biblioteki](/guide/cpp/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Montowanie `/opfs/...` z wątku strony rzuca błąd, podobnie jak każda ścieżka `/opfs`, gdy `fs.opfs` jest wyłączone.',
    "`threading: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threads/).":
        "`threading: 'mt'` działa na serwerze deweloperskim, ale nie działa w produkcji, gdy serwer nie wysyła nagłówków COOP/COEP; zobacz [Wątki i workery](/guide/threads/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Środowiska edge nie mają Web Workerów: nie ma `useWorker`, OPFS ani `mt`.',
};
