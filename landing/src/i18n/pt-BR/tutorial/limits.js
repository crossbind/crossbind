// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': 'Limites do binding',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'O C++ que o crossbind deixa de fora, como templates e sobrecargas por tipo, e como encapsulá-lo.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'O crossbind expõe um subconjunto de C++. O que fica fora dele é deixado de fora sem erro, e um pequeno wrapper o traz de volta.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "Um template não tem um tipo único, então `larger` não ganha binding; `largerInt`, uma função simples sobre ele, ganha. As sobrecargas se distinguem pelo número de argumentos: `describe(7, 'km')` funciona, mas a de `std::string` tem a mesma contagem que a de `int` e não pode ser alcançada.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        'Também ficam de fora: membros privados, operadores, uma segunda classe base e campos de array ou de struct. Uma função sobre um tipo que o crossbind não conhece, como `std::pair`, falha quando chamada. [Bindings de C++](/guide/bindings/#rules) tem as regras.',
    'Try it': 'Experimente',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "Chame `describe('seven', 'km')` e leia o erro: qual sobrecarga respondeu?",
    'Tutorial: {title}': 'Tutorial: {title}',
};
