// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'Wektory i mapy',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        'Przekazuj tablice do wektorów C++ i odczytuj wektory i mapy zwracane przez kod C++.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        'Parametr `std::vector` przyjmuje zwykłą tablicę. Wektor lub mapa zwracane przez kod C++ trafiają do kodu JavaScript jako obiekt z własnymi metodami.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` przyjmuje `std::vector<double>`, a `main.js` przekazuje mu tablicę. `split` zwraca `std::vector<std::string>`, który `m.toArray` zamienia na tablicę; `m` to moduł, z którym spełnia się Promise z `initNative()`.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` zwraca `std::map<std::string, int>`, odczytywaną przez `get(key)` i `size()`. W Web Workerze zwracany wektor jest już zwykłą tablicą; `toArray` przyjmuje oba, więc ten sam wiersz działa i tam.',
    'Try it': 'Wypróbuj',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'Podziel zdanie na spacjach i wyszukaj słowo, którego nie ma w `counts`.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
