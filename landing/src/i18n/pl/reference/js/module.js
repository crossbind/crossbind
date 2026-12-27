// The reference's "Module" page (src/reference/pages/js/module.js) in Polish, keyed by its English.
export default {
    Module: 'Moduł',
    'The object initNative resolves with: its bound names and its helpers.':
        'Obiekt zwracany przez initNative: jego udostępnione nazwy i funkcje pomocnicze.',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        'To, co zwraca `initNative()`: udostępnione funkcje i klasy oraz funkcje pomocnicze do przenoszenia danych i plików do modułu i z niego.',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        'Promise z `initNative()` zwraca moduł: udostępnione klasy, funkcje, typy wyliczeniowe i stałe, te same wartości, które dostają importy nazwane, wraz z tymi funkcjami pomocniczymi. W kompilacji wasm jest to moduł Emscripten.',
    Helpers: 'Funkcje pomocnicze',
    'Returns a bound `std::vector` as an array. Every runtime.':
        'Zwraca udostępniony `std::vector` jako tablicę. Każde środowisko.',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        'Zwraca tablicę jako udostępniony wektor; przyjmuje klasę albo jej nazwę. Każde środowisko.',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'Wirtualny system plików Emscripten, na przykład `FS.mkdir` i `FS.writeFile`, na brzegu sieci w pamięci. Tylko kompilacje wasm: przeglądarka, Node.js i edge. W kompilacji `st` nie sięga do `/opfs`; robią to C++ i funkcje pomocnicze poniżej.',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.':
        'Plik jako `Uint8Array`. Kompilacje wasm dla przeglądarki i Node.js.',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        'Każdy plik w `start` jako `[{ path, size }]`. Kompilacje wasm dla przeglądarki i Node.js.',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.":
        "`'/opfs'` lub `'/memfs'`, zależnie od opcji. Tylko przeglądarka.",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        'Sprawdza ścieżkę i przenosi ją do `/memfs` tam, gdzie OPFS nie jest dostępny. Tylko przeglądarka.',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        'Tworzy nowy folder, `<start>/<app>/automounted/<random>`, wraz z folderami nadrzędnymi i zwraca jego ścieżkę. Tylko przeglądarka.',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        'Przesyła strumieniowo obiekty `File`, takie jak te z `<input type=file>`, do systemu plików, w `parent` albo w przeciwnym razie w `getRandomPath()`, i zwraca ścieżkę każdego z nich. Tylko przeglądarka; zobacz [Pliki](/guide/files/).',
    Calls: 'Wywołania',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'Tam, gdzie kod C++ przyjmuje `std::vector`, zwykła tablica jest konwertowana przy każdym wywołaniu w trybie worker. W pozostałych przypadkach konwersja dotyczy tylko funkcji i konstruktorów, więc metodzie przekaż `toVector(...)`.',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'Moduł, który udostępnia wskaźnik, eksportuje też funkcje pomocnicze wskaźników (`cstring`, `allocBuffer`, `readBuffer` i pozostałe); zobacz [C++](/guide/cpp/#pointers). Każdy moduł pliku nagłówkowego eksportuje też `AllSymbols`, czyli sam uruchomiony moduł; jego import udostępnia wszystkie funkcje tego pliku nagłówkowego.',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        'Wyjątek C++ rzucony przez wywołanie trafia do kodu JavaScript jako `Error`; zobacz [Wyjątki](/guide/cpp/#exceptions).',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        'W [trybie worker](/reference/js/init-native/#worker) moduł jest obiektem pośredniczącym (proxy) dla modułu w workerze, podobnie jak każdy udostępniony obiekt. Każde wywołanie zwraca Promise, nawet tam, gdzie kod C++ jest synchroniczny, a `toArray` przyjmuje zwrócony wektor tak jak w wątku strony.',
};
