// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    'C++': 'C++',
    Numbers: '数字',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.': 'C++ 的数字、布尔值和 64 位整数如何传入 JavaScript。',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`、`double` 和 `bool` 会变成数字和布尔值。64 位整数会变成 `BigInt`，因此不会丢失任何一位数字。',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'JavaScript 的 `Number` 只在 2^53 以内是精确的。`fibonacci(90)` 比它大，所以它的 `int64_t` 结果以 `BigInt` 的形式传过来；把它转换成 `Number`，就能看到 `double` 会丢失哪些数字。',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        '64 位参数接受 `BigInt` 或整数值的 `Number`。类型错误的参数（比如给 `int` 传入字符串）会抛出 `TypeError`，而不是被当作 0 传过去。',
    'Try it': '试一试',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "打印每个结果的 `typeof`，然后在 `try` 中调用 `isEven('ten')` 并打印错误。",
    'Tutorial: {title}': '教程：{title}',
};
