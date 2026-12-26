// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'Vektoren und Maps',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        'Übergib Arrays an C++-Vektoren und lies die Vektoren und Maps, die C++ zurückgibt.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        'Ein `std::vector`-Parameter nimmt ein einfaches Array. Ein Vektor oder eine Map, die C++ zurückgibt, kommt als Objekt mit eigenen Methoden an.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` nimmt einen `std::vector<double>`, und `main.js` übergibt ihm ein Array. `split` gibt einen `std::vector<std::string>` zurück, den `m.toArray` in ein Array umwandelt; `m` ist das Modul, zu dem `initNative()` aufgelöst wird.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` gibt eine `std::map<std::string, int>` zurück, gelesen mit `get(key)` und `size()`. In einem Web Worker ist ein zurückgegebener Vektor bereits ein einfaches Array; `toArray` nimmt beides, daher funktioniert dieselbe Zeile auch dort.',
    'Try it': 'Ausprobieren',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'Teile einen Satz an seinen Leerzeichen und schlage ein Wort nach, das nicht in `counts` steht.',
    'Tutorial: {title}': 'Tutorial: {title}',
};
