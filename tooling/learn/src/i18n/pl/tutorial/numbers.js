// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: 'Liczby',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'Jak liczby, wartości logiczne i 64-bitowe liczby całkowite C++ trafiają do kodu JavaScript.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double` i `bool` trafiają do kodu JavaScript jako liczby i wartości logiczne. 64-bitowa liczba całkowita trafia jako `BigInt`, więc nie ginie żadna cyfra.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        '`Number` w języku JavaScript jest dokładny tylko do 2^53. `fibonacci(90)` jest większe, więc jego wynik `int64_t` przechodzi jako `BigInt`; zamiana na `Number` pokazuje cyfry, które straciłby `double`.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        'Parametr 64-bitowy przyjmuje `BigInt` lub całkowity `Number`. Argument niewłaściwego typu, na przykład ciąg znaków dla `int`, zgłasza `TypeError`, zamiast przejść jako 0.',
    'Try it': 'Wypróbuj',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "Wypisz `typeof` każdego wyniku, a potem wywołaj `isEven('ten')` wewnątrz `try` i wypisz błąd.",
    'Tutorial: {title}': 'Samouczek: {title}',
};
