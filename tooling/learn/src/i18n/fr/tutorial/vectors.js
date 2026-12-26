// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'Vecteurs et maps',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        'Passez des tableaux à des vecteurs C++ et lisez les vecteurs et les maps que renvoie le C++.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        'Un paramètre `std::vector` accepte un simple tableau. Un vecteur ou une map que renvoie le C++ arrive sous forme d’objet doté de ses propres méthodes.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` prend un `std::vector<double>` et `main.js` lui passe un tableau. `split` renvoie un `std::vector<std::string>`, que `m.toArray` convertit en tableau\u202f; `m` est le module avec lequel `initNative()` se résout.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` renvoie une `std::map<std::string, int>`, qui se lit avec `get(key)` et `size()`. Dans un Web Worker, un vecteur renvoyé est déjà un simple tableau\u202f; `toArray` accepte les deux, donc la même ligne y fonctionne aussi.',
    'Try it': 'Essayer',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'Découpez une phrase sur ses espaces, et cherchez un mot absent de `counts`.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
