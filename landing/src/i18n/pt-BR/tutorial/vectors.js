// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'Vetores e mapas',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        'Passe arrays para vetores C++ e leia os vetores e os mapas que o C++ retorna.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        'Um parâmetro `std::vector` recebe um array simples. Um vetor ou um mapa que o C++ retorna chega como um objeto com métodos próprios.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` recebe um `std::vector<double>`, e o `main.js` entrega um array a ela. `split` retorna um `std::vector<std::string>`, que `m.toArray` transforma em um array; `m` é o módulo para o qual `initNative()` resolve.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` retorna um `std::map<std::string, int>`, lido com `get(key)` e `size()`. Em um Web Worker, um vetor retornado já é um array simples; `toArray` aceita os dois, então a mesma linha funciona ali.',
    'Try it': 'Experimente',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'Divida uma frase nos espaços dela e procure uma palavra que não está em `counts`.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
