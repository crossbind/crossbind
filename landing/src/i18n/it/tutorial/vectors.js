// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'Vettori e mappe',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        'Passa array ai vettori C++ e leggi i vettori e le mappe che il C++ restituisce.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        'Un parametro `std::vector` accetta un semplice array. Un vettore o una mappa che il C++ restituisce arriva come oggetto con metodi propri.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` accetta un `std::vector<double>` e `main.js` gli passa un array. `split` restituisce un `std::vector<std::string>`, che `m.toArray` trasforma in array; `m` è il modulo con cui si risolve la Promise di `initNative()`.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` restituisce una `std::map<std::string, int>`, letta con `get(key)` e `size()`. In un Web Worker un vettore restituito è già un semplice array; `toArray` accetta entrambi, quindi la stessa riga funziona anche lì.',
    'Try it': 'Prova tu',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'Dividi una frase sui suoi spazi, e cerca una parola che non è in `counts`.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
