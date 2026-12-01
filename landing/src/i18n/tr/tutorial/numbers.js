// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: 'Sayılar',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        "C++ sayılarının, boolean değerlerinin ve 64 bit tam sayıların JavaScript'e nasıl geçtiği.",
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double` ve `bool`, sayı ve boolean olarak gelir. 64 bit bir tam sayı `BigInt` olarak gelir; böylece hiçbir basamak kaybolmaz.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        "Bir JavaScript `Number` değeri yalnızca 2^53'e kadar kesindir. `fibonacci(90)` bundan büyüktür; bu yüzden `int64_t` sonucu `BigInt` olarak geçer. Onu `Number` değerine çevirmek, bir `double` değerinin kaybedeceği basamakları gösterir.",
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        '64 bit bir parametre bir `BigInt` ya da tam sayı olan bir `Number` alır. Yanlış tipte bir argüman, örneğin bir `int` için verilen bir string, 0 olarak geçmek yerine `TypeError` fırlatır.',
    'Try it': 'Deneyin',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "Her sonucun `typeof` değerini yazdırın, sonra `isEven('ten')` çağrısını bir `try` içinde yapıp hatayı yazdırın.",
    'Tutorial: {title}': 'Öğretici: {title}',
};
