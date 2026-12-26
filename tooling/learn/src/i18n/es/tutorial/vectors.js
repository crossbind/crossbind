// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'Vectores y mapas',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        'Pasa arrays a vectores de C++ y lee los vectores y mapas que devuelve C++.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        'Un parámetro `std::vector` admite un array simple. Un vector o un mapa que devuelve C++ llega como un objeto con sus propios métodos.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` recibe un `std::vector<double>` y `main.js` le pasa un array. `split` devuelve un `std::vector<std::string>`, que `m.toArray` convierte en un array; `m` es el módulo con el que se resuelve `initNative()`.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` devuelve un `std::map<std::string, int>`, que se lee con `get(key)` y `size()`. En un Web Worker, un vector devuelto ya es un array simple; `toArray` admite ambos, así que la misma línea funciona allí.',
    'Try it': 'Pruébalo',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'Divide una frase por sus espacios y busca una palabra que no esté en `counts`.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
