// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Spanish, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: 'Números',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lección {number} del tutorial de crossbind.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'Cómo pasan a JavaScript los números, los booleanos y los enteros de 64 bits de C++.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double` y `bool` llegan como números y booleanos. Un entero de 64 bits llega como `BigInt`, así que no se pierde ningún dígito.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'Un `Number` de JavaScript solo es exacto hasta 2^53. `fibonacci(90)` es mayor, así que su resultado `int64_t` cruza como `BigInt`; convertirlo en `Number` muestra los dígitos que perdería un `double`.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        'Un parámetro de 64 bits admite un `BigInt` o un `Number` entero. Un argumento del tipo incorrecto, por ejemplo un string para un `int`, lanza un `TypeError` en lugar de cruzar como 0.',
    'Try it': 'Pruébalo',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "Imprime el `typeof` de cada resultado, y luego llama a `isEven('ten')` dentro de un `try` e imprime el error.",
    'Tutorial: {title}': 'Tutorial: {title}',
};
