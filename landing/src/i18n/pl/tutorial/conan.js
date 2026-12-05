// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    Libraries: 'Biblioteki',
    'A Conan package': 'Pakiet Conan',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'Użyj biblioteki C lub C++ z ConanCenter, podając ją w konfiguracji.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'Biblioteki C i C++ z ConanCenter dzieli od Ciebie jeden wiersz konfiguracji: `conan:zlib/zlib.h` to plik nagłówkowy biblioteki zlib z jej pakietu Conan.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` podaje pakiet i jego wersję, a crossbind zleca narzędziu Conan zbudowanie go dla platformy. `main.js` importuje z pliku nagłówkowego z `conan:` przed nazwą pakietu, a wymienione funkcje są udostępniane.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'To pasuje do pakietu z API języka C. Biblioteka C++ złożona z samych szablonów sama niczego nie udostępnia: dołącz ją we własnym kodzie C++, tak jak w lekcji [C++ z biblioteką](/tutorial/zstd/). Strona [ConanCenter](/guide/conan/) opisuje oba przypadki.',
    'Try it': 'Wypróbuj',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        'Zapytaj `compressBound` o 10 bajtów i o milion i zobacz, jak niewiele rośnie narzut.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
