// The guide's "Object lifetime" page (src/guide/pages/object-lifetime.js) in Polish, keyed by its English.
export default {
    'Object lifetime': 'Cykl życia obiektów',
    'When the C++ and Rust objects JavaScript holds are freed, when to free one yourself, and what stays for C++ to free.':
        'Kiedy zwalniane są obiekty C++ i Rust trzymane przez JavaScript, kiedy zwolnić obiekt samodzielnie i co zostaje do zwolnienia po stronie C++.',
    "An object crossbind hands to JavaScript is freed when the garbage collector reclaims its last handle, and `.delete()` frees it at once. Most objects need nothing more: call `.delete()` for the few that hold a lot of memory or a resource, and free what a library returns through a raw pointer with the library's own function.":
        'Obiekt, który crossbind przekazuje do kodu JavaScript, jest zwalniany, gdy mechanizm odśmiecania pamięci (garbage collector) odzyska jego ostatni uchwyt, a `.delete()` zwalnia go od razu. Większość obiektów nie potrzebuje niczego więcej: wywołaj `.delete()` dla tych nielicznych, które zajmują dużo pamięci lub trzymają zasób, a to, co biblioteka zwraca przez surowy wskaźnik, zwalniaj własną funkcją biblioteki.',
    'What the collector frees': 'Co zwalnia mechanizm odśmiecania',
    'Where the runtime has `FinalizationRegistry` (browsers, on the page thread and in a worker; Node.js, in wasm and Node-API builds; React Native 0.88 and later), the collector frees:':
        'Tam, gdzie środowisko uruchomieniowe ma `FinalizationRegistry` (przeglądarki, w wątku strony i w workerze; Node.js, w kompilacjach wasm i Node-API; React Native 0.88 i nowsze), mechanizm odśmiecania zwalnia:',
    'an instance of a C++ class made with `new`, which C++ holds through a `std::shared_ptr`;':
        'instancję klasy C++ utworzoną przez `new`, którą C++ trzyma przez `std::shared_ptr`;',
    'a value a function or a method returns, a struct, a class or a `std::vector`, which crosses as a copy;':
        'wartość zwracaną przez funkcję lub metodę, strukturę, klasę lub `std::vector`, która przechodzi jako kopia;',
    'a vector `toVector` builds, and an instance of a Rust struct made with `new`;':
        'wektor zbudowany przez `toVector` i instancję struktury Rust utworzoną przez `new`;',
    "in worker mode, the worker's object behind each handle the main thread lets go of. A vector the worker returns arrives as a plain array, and its C++ copy is freed as it crosses.":
        'w trybie worker obiekt workera za każdym uchwytem, którego wątek główny przestaje używać. Wektor zwracany przez workera dociera jako zwykła tablica, a jego kopia C++ jest zwalniana podczas przekazywania.',
    "The collector runs when it chooses, and it weighs only a handle's small JavaScript object, not the C++ memory behind it. Call `.delete()` on an object that holds a lot of memory or a resource, and on objects made in a loop; the handle cannot be used after it. On React Native before 0.88, whose Hermes engine has no `FinalizationRegistry`, `.delete()` is the only way to free an object.":
        'Mechanizm odśmiecania działa, kiedy sam zdecyduje, i bierze pod uwagę tylko mały obiekt JavaScript uchwytu, a nie pamięć C++ za nim. Wywołaj `.delete()` na obiekcie, który zajmuje dużo pamięci lub trzyma zasób, i na obiektach tworzonych w pętli; po tym uchwytu nie można już używać. We frameworku React Native przed wersją 0.88, którego silnik Hermes nie ma `FinalizationRegistry`, `.delete()` to jedyny sposób zwolnienia obiektu.',
    'What stays with C++': 'Co zostaje po stronie C++',
    "An object a function returns through a raw pointer (`T *`): the instance points at it and frees nothing, and nor does a `NativePointer` handle for memory a library returns ([rule 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Free that memory with the library's own function. A handle does free what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).":
        'Obiekt zwracany przez funkcję przez surowy wskaźnik (`T *`): instancja wskazuje na niego i niczego nie zwalnia, podobnie jak uchwyt `NativePointer` do pamięci zwracanej przez bibliotekę ([zasada 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Zwolnij tę pamięć własną funkcją biblioteki. Uchwyt zwalnia natomiast to, co crossbind dla niego przydzielił (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).',
    'An object C++ keeps: a C++ function that stores an object it gets from JavaScript takes it as a `std::shared_ptr`, or the object goes when JavaScript lets go of it.':
        'Obiekt, który zachowuje C++: funkcja C++, która przechowuje obiekt otrzymany z kodu JavaScript, przyjmuje go jako `std::shared_ptr`, inaczej obiekt zniknie, gdy kod JavaScript przestanie go trzymać.',
    'The handle a mutable global arrives as ([rule 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): the module keeps it while it runs, so letting go of it frees nothing.':
        'Uchwyt, jako który dociera modyfikowalna zmienna globalna ([zasada 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): moduł trzyma go, dopóki działa, więc puszczenie go niczego nie zwalnia.',
    'Pointers into an object': 'Wskaźniki do wnętrza obiektu',
    "A pointer a method or a field hands out can point into the object it came from: a raw pointer or a reference to an object that cannot be copied, a member behind a `std::unique_ptr`, the object itself from a fluent call, or a `NativePointer` into its memory. The pointer's handle keeps that object alive, so the object goes once nothing reaches either handle, and `.delete()` on the object's own handle frees it only after the pointer's handle goes too:":
        'Wskaźnik wydany przez metodę lub pole może wskazywać do wnętrza obiektu, z którego pochodzi: surowy wskaźnik lub referencja do obiektu, którego nie można skopiować, składowa za `std::unique_ptr`, sam obiekt z wywołania łańcuchowego albo `NativePointer` do jego pamięci. Uchwyt wskaźnika utrzymuje ten obiekt przy życiu, więc obiekt znika dopiero wtedy, gdy nic nie sięga żadnego z uchwytów, a `.delete()` na własnym uchwycie obiektu zwalnia go dopiero po zniknięciu również uchwytu wskaźnika:',
    'A pointer a free function or a static method returns keeps nothing alive: hold the object it points into for as long as you use the pointer.':
        'Wskaźnik zwracany przez wolną funkcję lub metodę statyczną niczego nie utrzymuje przy życiu: trzymaj obiekt, do którego wskazuje, tak długo, jak używasz wskaźnika.',
    'Files, sockets and other resources': 'Pliki, gniazda i inne zasoby',
    'A C++ class that wraps a file, a GPU buffer or a socket releases it in its destructor (RAII), so `.delete()` closes it at once:':
        'Klasa C++, która opakowuje plik, bufor GPU lub gniazdo, zwalnia je w destruktorze (RAII), więc `.delete()` od razu je zamyka:',
    'Reference cycles': 'Cykle referencji',
    "Handles follow JavaScript's rules. A handle of a C++ `shared_ptr` held by a closure that the same object keeps makes a cycle the collector does not break: capture no such handle in a long-lived closure, or break the cycle when you are done. The full rules of pointers and handles: [C++ types](/reference/bindings/cpp/).":
        'Uchwyty podlegają zasadom języka JavaScript. Uchwyt `shared_ptr` C++ trzymany przez domknięcie, które przechowuje ten sam obiekt, tworzy cykl, którego mechanizm odśmiecania nie przerywa: nie przechwytuj takiego uchwytu w długo żyjącym domknięciu albo przerwij cykl, gdy skończysz. Pełne zasady dotyczące wskaźników i uchwytów: [Typy C++](/reference/bindings/cpp/).',
};
