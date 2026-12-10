// The guide's "C++" page (src/guide/pages/cpp.js) in Polish, keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        'Podzbiór C++ udostępniany automatycznie, tabela typów i sposób na opakowanie reszty.',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        'Nie ma makr bindingów do pisania: generator czyta plik nagłówkowy i pisze most. Obsługuje podzbiór C++. W jego obrębie wszystko jest udostępniane; poza nim opakuj API w coś, co się w nim mieści.',
    'The rules': 'Zasady',
    'The public surface belongs in the header': 'Publiczny interfejs należy do pliku nagłówkowego',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        'Generator bindingów czyta tylko pliki nagłówkowe: klasa zdefiniowana wyłącznie w pliku `.cpp`, anonimowa przestrzeń nazw wokół API albo funkcja `static` o zasięgu pliku są dla niego niewidoczne. Publiczne składowe są udostępniane, prywatne nie.',
    'A class binds with its first base': 'Klasa jest udostępniana z pierwszą klasą bazową',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        'Dziedziczenie z jednej klasy bazowej działa, łącznie z metodami `virtual`. Klasa z kilkoma klasami bazowymi też jest udostępniana, ale tylko z pierwszą z nich: składowych pozostałych brakuje w kodzie JavaScript, a obiekt nie jest akceptowany tam, gdzie oczekiwana jest inna klasa bazowa. Dla takiej składowej daj klasie własną metodę, która ją wywołuje, albo użyj kompozycji.',
    'Templates bind through a plain class or function': 'Szablony są udostępniane przez zwykłą klasę lub funkcję',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        'Szablon nie jest udostępniany, a jawna instancjacja ani alias tego nie zmieniają. Umieść zwykłą klasę lub funkcję nad instancjacją, której potrzebujesz w kodzie JavaScript:',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        'Aby udostępnić samo `Buffer<int>` pod nazwą, zarejestruj je ręcznie: [wyjście awaryjne](#escape).',
    'Overloads differ by argument count': 'Przeciążenia różnią się liczbą argumentów',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        'Wywołanie trafia do przeciążenia, które przyjmuje tyle argumentów, ile przekazuje. Z dwóch przeciążeń o tej samej liczbie argumentów udostępniane jest pierwsze zadeklarowane, a dla drugiego budowanie wypisuje `embind cannot bind another overload of …, ignored.`: nadaj mu inną nazwę.',
    'Fields are properties': 'Pola są właściwościami',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        'Publiczne pola liczbowe, `bool` i `std::string` w klasie lub strukturze C są odczytywane i zapisywane jako właściwości. Pola typu wektor, `shared_ptr` lub klasa wymagają metod dostępowych, a tablice nie są udostępniane.',
    'Three static names are taken': 'Trzy nazwy statyczne są zajęte',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'Klasa JavaScript jest funkcją, która ma już `length`, `name` i `prototype`. Metoda statyczna o jednej z tych nazw jest pomijana, a budowanie to zgłasza: `Static method length cannot become a property of a JavaScript class, skipped.` Nadaj jej inną nazwę w klasie opakowującej.',
    'unique_ptr parameters': 'Parametry unique_ptr',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        'Funkcja może zwracać `std::unique_ptr`: kod JavaScript otrzymuje obiekt i staje się jego właścicielem. Funkcja, metoda lub konstruktor, które go przyjmują, są pomijane, a budowanie wypisuje dla nich wiersz: wywołanie zniszczyłoby obiekt, który wciąż trzyma uchwyt JavaScript. Przyjmuj referencję albo `std::shared_ptr`, gdy kod C++ zachowuje obiekt.',
    'Primitive types': 'Typy podstawowe',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`, `short`, `int` i ich odmiany bez znaku',
    'a `char` parameter also takes a one-character string': 'parametr `char` przyjmuje też jednoznakowy ciąg znaków',
    'takes a `BigInt` or a safe-integer `Number`':
        'przyjmuje `BigInt` albo `Number` w zakresie bezpiecznych liczb całkowitych',
    '`Number` on wasm32, `BigInt` on React Native': '`Number` w wasm32, `BigInt` we frameworku React Native',
    'see [pointers](#pointers)': 'zobacz [wskaźniki](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`':
        'wartość albo `null`, gdy jest pusta; parametr przyjmuje też `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17; można go pominąć jako ostatni argument funkcji. `T` to typ, który przechowuje [wektor](#containers)',
    anything: 'cokolwiek',
    'the untyped escape hatch': 'nietypowane wyjście awaryjne',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        'Argument złego typu rzuca `TypeError`, zamiast przejść jako 0. Parametr typu wyliczeniowego przyjmuje element tego typu albo jego liczbę.',
    'Vectors, maps and enums': 'Wektory, mapy i typy wyliczeniowe',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'Wektory są udostępniane pod wygenerowanymi nazwami: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` i `VectorString`. Wektor obiektów to `std::vector<std::shared_ptr<MyClass>>`, który staje się `VectorMyClass`; wektor obiektów klasy przechowywanych przez wartość nie jest udostępniany.',
    'To work with plain arrays, convert with two module helpers:':
        'Aby pracować ze zwykłymi tablicami, konwertuj je dwiema funkcjami pomocniczymi modułu:',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'Mapy są udostępniane w ten sam sposób (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Typy wyliczeniowe, zarówno `enum`, jak i `enum class`, docierają jako obiekty, których kluczami są nazwy ich elementów.',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        'Funkcja korzystająca z innego typu (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, wektor wartości `bool` lub wektorów) nadal jest udostępniana, ale przy wywołaniu rzuca błąd: `Cannot call … due to unbound types`. Zwracaj strukturę albo jeden z powyższych kontenerów lub zarejestruj typ [ręcznie](#escape).',
    'Worker mode returns arrays': 'Tryb worker zwraca tablice',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        'W trybie worker zwracany `std::vector` dociera jako zwykła tablica zamiast wektora. `m.toArray()` przyjmuje jedno i drugie, więc kod, który z niego korzysta, działa w obu przypadkach.',
    Pointers: 'Wskaźniki',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        'Surowe wskaźniki są udostępniane. To, co nie może stać się obiektem, przechodzi jako uchwyt: nieprzezroczysty `NativePointer`, który przechowuje adres i jest właścicielem tego, co crossbind dla niego przydzielił.',
    '`const char *` parameter': 'parametr `const char *`',
    'a string, a handle or `null`': 'ciąg znaków, uchwyt albo `null`',
    '`const char *` return': 'zwracany `const char *`',
    'a string or `null`': 'ciąg znaków albo `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`, `void *`, `T **`, wskaźniki do liczb',
    'a handle': 'uchwyt',
    '`T *` to a class or struct the header binds': '`T *` do klasy lub struktury, którą udostępnia plik nagłówkowy',
    'an instance': 'instancja',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)':
        '`T *` do typu, który plik nagłówkowy tylko deklaruje (`sqlite3`, `PJ`)',
    '`int &`, `double &`, `std::string &` out-parameters': 'parametry wyjściowe `int &`, `double &`, `std::string &`',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        'uchwyt z `allocPointer` lub `allocString`, odczytywany po wywołaniu',
    'function pointer': 'wskaźnik do funkcji',
    'a JavaScript function, a handle or `null`': 'funkcja JavaScript, uchwyt albo `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        'Każdy moduł, który udostępnia wskaźnik, eksportuje też funkcje pomocnicze do tworzenia i odczytywania uchwytów: `cstring` i `readCString`, `allocBuffer` i `allocPointer` (wypełnione zerami), `allocString` i `readString`, `readNumberAt` i `writeNumberAt`, `readPointerAt` i `writePointerAt`, `readBuffer` (kopia jako `Uint8Array`) i `writeBuffer` oraz `releaseCallback`.',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        'Tylko `const char *` jest konwertowany na ciąg znaków. Wynik `char *` to pamięć, którą przekazuje biblioteka: pozostaje uchwytem, który odczytujesz, a potem zwalniasz tak, jak przewiduje biblioteka. Ciąg znaków przekazany jako `const char *` żyje tylko przez czas wywołania; jeśli kod C zachowuje wskaźnik, przekaż uchwyt `cstring` i trzymaj go, dopóki kod C go potrzebuje.',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        'Funkcja JavaScript przekazana jako wskaźnik do funkcji zajmuje gniazdo w module, dopóki nie zwolni go `releaseCallback(fn)`. Z `useWorker: true` uchwyty są obiektami proxy, a funkcje JavaScript nie mogą przejść do workera.',
    'Constants and macros': 'Stałe i makra',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        'Dyrektywa `#define` z wartością liczbową, znakową, tekstową lub logiczną oraz globalna stała `const` lub `constexpr` tych typów są udostępniane jako stałe modułu. Udostępniane są tylko importowane nazwy, więc tysiące makr nic nie kosztują, dopóki nie użyjesz któregoś z nich:',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        'Makro funkcyjne, które wywołuje jedną udostępnioną funkcję, makro, które zmienia nazwę jednej z nich, funkcja ze zmienną liczbą argumentów i modyfikowalna zmienna globalna też są udostępniane, ale tylko gdy wymienisz je w `import { ... }`; `import * as` nie sięga żadnego z nich. Szczegóły: [Typy C++](/reference/bindings/cpp/).',
    'What a library header binds': 'Co udostępnia plik nagłówkowy biblioteki',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        'Twoje własne pliki nagłówkowe udostępniają każdą funkcję i klasę. Plik nagłówkowy zależności (jednej z [bibliotek](/guide/prebuilt-libraries/) crossbind lub pakietu z rejestru [ConanCenter](/guide/conan/)) udostępnia swoje typy wyliczeniowe, importowane funkcje i klasy, do których one sięgają, wraz z ich klasami bazowymi. To, do czego nie sięga nic, co importujesz, jest pomijane, podobnie jak kod biblioteki, którego tylko to używa.',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`, `import()`, `require`, samo `import 'x.h'` oraz import samego `initNative` udostępniają cały plik nagłówkowy. W pozostałych przypadkach funkcja wywoływana przez obiekt modułu (`m.GDALVersionInfo()`) nadal wymaga importu nazwanego; bez niego wywołanie kończy się błędem `m.GDALVersionInfo is not a function`. Serwery deweloperskie udostępniają nowo zaimportowaną funkcję po zapisaniu pliku.",
    Exceptions: 'Wyjątki',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        'Zgłaszaj niepowodzenie, rzucając wyjątek w C++ i przechwytując go w kodzie JavaScript, zamiast używać kodów stanu lub parametrów wyjściowych.',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        'W wasm komunikat ma postać `"<type>: <what()>"`, a jego części są też dostępne jako `e.cppType` i `e.cppMessage`. We frameworku React Native (JSI) i w addonie Node-API jest to sam tekst `what()`.',
    Memory: 'Pamięć',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'Uchwyt zwalnia tylko to, co crossbind dla niego przydzielił. Kiedy obiekty są zwalniane i kiedy wywołać `.delete()`: [Cykl życia obiektów](/guide/object-lifetime/).',
    'Wrapping what does not fit': 'Opakowywanie tego, co się nie mieści',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        'Dla biblioteki pełnej szablonów, wielodziedziczenia lub wywołań opartych na wskaźnikach umieść przed nią przejrzystą klasę. Udostępniana jest klasa opakowująca; typ z projektu źródłowego zostaje w jej wnętrzu.',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        'Aplikacja trzyma swoje klasy opakowujące w `src/native`. Opublikowany pakiet zawiera własne, więc otrzymuje je każdy, kto go zainstaluje.',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "Typy dla każdego pliku nagłówkowego i importu Rust są generowane w `.crossbind/`. Ich konfiguracja oraz `dts: 'promise'` dla trybu worker: [Runtime API](/reference/js/init-native/#types).",
    'The escape hatch': 'Wyjście awaryjne',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        'Gdy nie pasują ani zasady, ani klasa opakowująca, napisz ręcznie plik interfejsu SWIG obok pliku nagłówkowego. Udostępnia on instancję szablonu pod nazwą, rejestruje kontener, którego generator nie obsługuje, albo dodaje metodę, której brakuje klasie: zobacz [Niestandardowe bindingi](/guide/custom-bindings/).',
    Note: 'Uwaga',
};
