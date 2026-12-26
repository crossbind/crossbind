// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Italian, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: 'Numeri',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lezione {number} del tutorial di crossbind.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'Come numeri, booleani e interi a 64 bit del C++ passano in JavaScript.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double` e `bool` arrivano come numeri e booleani. Un intero a 64 bit arriva come `BigInt`, così non si perde nessuna cifra.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'Un `Number` JavaScript è esatto solo fino a 2^53. `fibonacci(90)` è più grande, quindi il suo risultato `int64_t` passa come `BigInt`; trasformarlo in `Number` mostra le cifre che un `double` perderebbe.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        'Un parametro a 64 bit accetta un `BigInt` o un `Number` intero. Un argomento del tipo sbagliato, per esempio una stringa per un `int`, lancia un `TypeError` invece di passare come 0.',
    'Try it': 'Prova tu',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "Stampa `typeof` di ogni risultato, poi chiama `isEven('ten')` dentro un `try` e stampa l’errore.",
    'Tutorial: {title}': 'Tutorial: {title}',
};
