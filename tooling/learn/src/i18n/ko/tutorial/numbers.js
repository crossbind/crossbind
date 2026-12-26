// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: '숫자',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'C++ 숫자, 불리언, 64비트 정수가 JavaScript로 넘어가는 방식.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double`, `bool`은 숫자와 불리언으로 도착합니다. 64비트 정수는 `BigInt`로 도착하므로 잃어버리는 자릿수가 없습니다.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'JavaScript `Number`는 2^53까지만 정확합니다. `fibonacci(90)`은 그보다 크므로 `int64_t` 결과가 `BigInt`로 넘어갑니다. 이를 `Number`로 바꾸면 `double`이 잃어버릴 자릿수가 드러납니다.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        '64비트 매개변수는 `BigInt`나 정수인 `Number`를 받습니다. 예를 들어 `int` 자리에 문자열을 넘기는 것처럼 타입이 틀린 인수는 0으로 넘어가지 않고 `TypeError`를 던집니다.',
    'Try it': '해 보기',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "각 결과의 `typeof`를 출력한 다음, `try` 안에서 `isEven('ten')`을 호출하고 오류를 출력하세요.",
    'Tutorial: {title}': '자습서: {title}',
};
