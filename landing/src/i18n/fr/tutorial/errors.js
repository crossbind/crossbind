// The tutorial's "Optional values and exceptions" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    'C++': 'C++',
    'Optional values and exceptions': 'Valeurs optionnelles et exceptions',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'An empty std::optional and a thrown C++ exception, as JavaScript sees them.':
        'Un std::optional vide et une exception C++ levée, tels que JavaScript les voit.',
    'An empty `std::optional` arrives as no value, and a C++ exception as an `Error`.':
        'Un `std::optional` vide arrive comme une absence de valeur, et une exception C++ comme un objet `Error`.',
    '`indexOf` returns a `std::optional<int>`: the index when the letter is there, and no value when the optional is empty, which `??` replaces with a default. Its `char` parameter takes a one-letter string.':
        '`indexOf` renvoie un `std::optional<int>`\u00a0: l’indice quand la lettre est présente, et rien du tout quand la valeur optionnelle est vide, ce que `??` remplace par une valeur par défaut. Son paramètre `char` prend une chaîne d’une seule lettre.',
    "`parsePercent` throws a `std::out_of_range`, and `main.js` catches it as an `Error`. On the web its message is the exception's type followed by its text.":
        '`parsePercent` lève une exception `std::out_of_range`, et `main.js` l’intercepte comme un objet `Error`. Sur le Web, son message est le type de l’exception suivi de son texte.',
    'Try it': 'Essayer',
    "Add `'abc'` to the list: `std::stoi` throws an exception of its own. Then look for a letter that occurs twice.":
        "Ajoutez `'abc'` à la liste\u00a0: `std::stoi` lève alors sa propre exception. Cherchez ensuite une lettre qui apparaît deux fois.",
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
