// The tutorial's "Numbers" lesson (tooling/learn/src/tutorial.js) in Indonesian, keyed by its English.
export default {
    'C++': 'C++',
    Numbers: 'Angka',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Pelajaran {number} dari tutorial crossbind.',
    'How C++ numbers, booleans and 64-bit integers cross into JavaScript.':
        'Cara angka, boolean, dan bilangan bulat 64-bit C++ melintas ke JavaScript.',
    '`int`, `double` and `bool` arrive as numbers and booleans. A 64-bit integer arrives as a `BigInt`, so no digit goes missing.':
        '`int`, `double`, dan `bool` sampai sebagai angka dan boolean. Bilangan bulat 64-bit sampai sebagai `BigInt`, sehingga tidak ada digit yang hilang.',
    'A JavaScript `Number` is exact only up to 2^53. `fibonacci(90)` is larger, so its `int64_t` result crosses as a `BigInt`; turning it into a `Number` shows the digits a `double` would lose.':
        '`Number` JavaScript hanya tepat sampai 2^53. `fibonacci(90)` lebih besar dari itu, sehingga hasil `int64_t` dari fungsi tersebut melintas sebagai `BigInt`; mengubahnya menjadi `Number` menunjukkan digit yang akan hilang pada `double`.',
    'A 64-bit parameter takes a `BigInt` or a whole `Number`. An argument of the wrong type, a string for an `int` say, throws a `TypeError` instead of crossing as 0.':
        'Parameter 64-bit menerima `BigInt` atau `Number` berupa bilangan bulat. Argumen dengan tipe yang salah, misalnya string untuk `int`, melempar `TypeError`, bukan melintas sebagai 0.',
    'Try it': 'Coba',
    "Print `typeof` each result, then call `isEven('ten')` inside a `try` and print the error.":
        "Cetak `typeof` setiap hasil, lalu panggil `isEven('ten')` di dalam `try` dan cetak kesalahannya.",
    'Tutorial: {title}': 'Tutorial: {title}',
};
