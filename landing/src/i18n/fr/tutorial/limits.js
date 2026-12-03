// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in French, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': 'Limites du binding',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Leçon {number} du tutoriel crossbind.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'Le C++ que crossbind laisse de côté, comme les templates et les surcharges par type, et comment l’envelopper.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind expose à JavaScript un sous-ensemble du C++. Ce qui sort de ce sous-ensemble est ignoré sans erreur, et une petite surcouche le rend accessible.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "Un template n’a pas de type unique\u00a0: `larger` n’est donc pas exposé\u202f; `largerInt`, une simple fonction qui s’appuie dessus, l’est. Les surcharges se distinguent par leur nombre d’arguments\u00a0: `describe(7, 'km')` fonctionne, mais celle qui prend un `std::string` a autant d’arguments que celle qui prend un `int`, et reste inaccessible.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        'Sont aussi ignorés\u00a0: les membres privés, les opérateurs, une deuxième classe de base, et les champs de type tableau ou structure. Une fonction qui utilise un type que crossbind ne connaît pas, comme `std::pair`, échoue à l’appel. [Bindings C++](/guide/bindings/#rules) donne les règles.',
    'Try it': 'Essayer',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "Appelez `describe('seven', 'km')` et lisez l’erreur\u00a0: quelle surcharge a répondu\u202f?",
    'Tutorial: {title}': 'Tutoriel\u00a0: {title}',
};
