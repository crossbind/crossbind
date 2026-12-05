// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++': 'C++',
    Numbers: '數字',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.': 'C++ 的數字、布林值和 64 位元整數如何傳進 JavaScript。',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`、`double` 和 `bool` 會變成數字和布林值。64 位元整數會變成 `BigInt`，所以不會遺失任何一位數字。',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'JavaScript 的 `Number` 只在 2^53 以內是精確的。`fibonacci(90)` 比它大，所以它的 `int64_t` 結果會以 `BigInt` 的形式傳過來；把它轉換成 `Number`，就能看到 `double` 會遺失哪些位數。',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        '64 位元參數接受 `BigInt` 或整數值的 `Number`。型別錯誤的引數（例如傳字串給 `int`）會拋出 `TypeError`，而不是被當成 0 傳過去。',
    'Try it': '試試看',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "印出每個結果的 `typeof`，然後在 `try` 中呼叫 `isEven('ten')` 並印出錯誤。",
    'Tutorial: {title}': '教學：{title}',
};
