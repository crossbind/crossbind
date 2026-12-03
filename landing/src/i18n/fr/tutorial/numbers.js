// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: 'Nombres',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'Comment les nombres, les booléens et les entiers 64 bits du C++ passent en JavaScript.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double` et `bool` arrivent sous forme de nombres et de booléens. Un entier 64 bits arrive sous forme de `BigInt`, pour qu’aucun chiffre ne se perde.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'Un `Number` JavaScript n’est exact que jusqu’à 2^53. `fibonacci(90)` est plus grand\u00a0: son résultat `int64_t` passe donc sous forme de `BigInt`\u202f; le convertir en `Number` montre les chiffres qu’un `double` perdrait.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        'Un paramètre 64 bits accepte un `BigInt` ou un `Number` entier. Un argument du mauvais type, par exemple une chaîne pour un `int`, lève une exception `TypeError` au lieu de passer sous forme de 0.',
    'Try it': 'Essayer',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "Affichez le `typeof` de chaque résultat, puis appelez `isEven('ten')` dans un `try` et affichez l’erreur.",
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
