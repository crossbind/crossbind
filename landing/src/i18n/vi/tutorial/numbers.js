// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: 'Số',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'Cách số, boolean và số nguyên 64 bit của C++ đi qua JavaScript.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double` và `bool` đến dưới dạng số và boolean. Một số nguyên 64 bit đến dưới dạng `BigInt`, nên không chữ số nào bị mất.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        'Một `Number` của JavaScript chỉ chính xác đến 2^53. `fibonacci(90)` lớn hơn, nên kết quả `int64_t` của nó đi qua dưới dạng `BigInt`; chuyển nó thành `Number` sẽ cho thấy những chữ số mà một `double` làm mất.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        'Một tham số 64 bit nhận `BigInt` hoặc một `Number` nguyên. Một đối số sai kiểu, chẳng hạn chuỗi cho một `int`, sẽ throw `TypeError` thay vì đi qua dưới dạng 0.',
    'Try it': 'Thử ngay',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "In `typeof` của mỗi kết quả, rồi gọi `isEven('ten')` bên trong một `try` và in lỗi ra.",
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
