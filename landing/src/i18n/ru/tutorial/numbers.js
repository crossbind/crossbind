// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: 'Числа',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'Как числа C++, логические значения и 64-битные целые попадают в JavaScript.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double` и `bool` приходят как числа и логические значения. 64-битное целое приходит как `BigInt`, поэтому ни одна цифра не теряется.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        '`Number` в JavaScript точен только до 2^53. `fibonacci(90)` больше, поэтому его результат `int64_t` передаётся как `BigInt`; если превратить его в `Number`, видно, какие цифры потерял бы `double`.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        '64-битный параметр принимает `BigInt` или целый `Number`. Аргумент неверного типа, например строка вместо `int`, выбрасывает `TypeError`, а не передаётся как 0.',
    'Try it': 'Попробуйте',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "Выведите `typeof` каждого результата, затем вызовите `isEven('ten')` внутри `try` и выведите ошибку.",
    'Tutorial: {title}': 'Учебник: {title}',
};
