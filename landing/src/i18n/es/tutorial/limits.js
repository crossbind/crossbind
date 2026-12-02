// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': 'Límites del binding',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'El C++ que crossbind deja fuera, como las plantillas y las sobrecargas por tipo, y cómo envolverlo.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind expone un subconjunto de C++. Lo que queda fuera se omite sin error, y un pequeño wrapper lo recupera.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "Una plantilla no tiene un tipo único, así que `larger` no se expone; `largerInt`, una función simple sobre ella, sí. Las sobrecargas se distinguen por su número de argumentos: `describe(7, 'km')` funciona, pero la de `std::string` tiene el mismo número que la de `int` y no se puede alcanzar.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        'También quedan fuera los miembros privados, los operadores, una segunda clase base y los campos de tipo array o struct. Una función sobre un tipo que no conoce, como `std::pair`, falla al llamarla. [Bindings de C++](/guide/bindings/#rules) tiene las reglas.',
    'Try it': 'Pruébalo',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "Llama a `describe('seven', 'km')` y lee el error: ¿qué sobrecarga respondió?",
    'Tutorial: {title}': 'Tutorial: {title}',
};
