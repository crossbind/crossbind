// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: '数値',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.': 'C++ の数値、真偽値、64 ビット整数が JavaScript にどう渡るか。',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`、`double`、`bool` は数値と真偽値として届きます。64 ビット整数は `BigInt` として届くので、桁が失われません。',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'JavaScript の `Number` が正確なのは 2^53 までです。`fibonacci(90)` はそれより大きいので、`int64_t` の結果は `BigInt` として渡ります。`Number` に変換すると、`double` で失われる桁がわかります。',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        '64 ビットの引数には `BigInt` か整数の `Number` を渡せます。`int` に文字列を渡すなど、型の違う引数は 0 として渡るのではなく、`TypeError` を投げます。',
    'Try it': '試してみる',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "各結果の `typeof` を出力し、次に `try` の中で `isEven('ten')` を呼び出して、エラーを出力してみましょう。",
    'Tutorial: {title}': 'チュートリアル：{title}',
};
