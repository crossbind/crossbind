// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in German, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: 'Zahlen',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Lektion {number} des crossbind-Tutorials.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'Wie C++-Zahlen, Booleans und 64-Bit-Ganzzahlen nach JavaScript gelangen.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double` und `bool` kommen als Zahlen und Booleans an. Eine 64-Bit-Ganzzahl kommt als `BigInt` an, damit keine Ziffer verloren geht.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'Eine JavaScript-`Number` ist nur bis 2^53 exakt. `fibonacci(90)` ist größer, daher gelangt sein `int64_t`-Ergebnis als `BigInt` herüber; die Umwandlung in eine `Number` zeigt die Ziffern, die ein `double` verlieren würde.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        'Ein 64-Bit-Parameter nimmt einen `BigInt` oder eine ganze `Number`. Ein Argument vom falschen Typ, etwa ein String für ein `int`, wirft einen `TypeError`, statt als 0 herüberzugelangen.',
    'Try it': 'Ausprobieren',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "Gib `typeof` jedes Ergebnisses aus, rufe dann `isEven('ten')` in einem `try` auf und gib den Fehler aus.",
    'Tutorial: {title}': 'Tutorial: {title}',
};
