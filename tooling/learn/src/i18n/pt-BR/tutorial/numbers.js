// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Brazilian Portuguese, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: 'Números',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lição {number} do tutorial do crossbind.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'Como os números, os booleanos e os inteiros de 64 bits do C++ atravessam para o JavaScript.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double` e `bool` chegam como números e booleanos. Um inteiro de 64 bits chega como um `BigInt`, para que nenhum dígito se perca.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'Um `Number` do JavaScript só é exato até 2^53. `fibonacci(90)` é maior, então o resultado `int64_t` dele atravessa como um `BigInt`; transformá-lo em um `Number` mostra os dígitos que um `double` perderia.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        'Um parâmetro de 64 bits recebe um `BigInt` ou um `Number` inteiro. Um argumento do tipo errado, uma string para um `int`, por exemplo, lança um `TypeError` em vez de atravessar como 0.',
    'Try it': 'Experimente',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "Imprima o `typeof` de cada resultado, depois chame `isEven('ten')` dentro de um `try` e imprima o erro.",
    'Tutorial: {title}': 'Tutorial: {title}',
};
