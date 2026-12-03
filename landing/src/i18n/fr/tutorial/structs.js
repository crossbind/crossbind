// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': 'Structures et enums',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'Des structures à champs publics et des enums délimitées, utilisées depuis JavaScript.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        'Les champs publics d’une structure deviennent des propriétés, et chaque membre d’une enum est accessible par son nom.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` crée un `Point` dont les deux champs valent zéro. Un champ est une propriété\u00a0: `await at.x` le lit et `at.x = 1` l’écrit. `step` prend le point par valeur\u00a0: le C++ travaille donc sur une copie et en renvoie un nouveau.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        'Les membres de `enum class Direction` sont `Direction.North`, `Direction.East`, etc., et ils passent tels quels au C++. Un champ de type nombre, `bool` ou `std::string` est une propriété\u202f; un champ de type vecteur ou classe nécessite des méthodes d’accès.',
    'Try it': 'Essayer',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'Parcourez le carré dans l’autre sens. Il n’y a pas de `turnLeft`\u00a0: appelez `turnRight` trois fois.',
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
