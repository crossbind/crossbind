// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'Векторы и словари',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        'Передавайте массивы в векторы C++ и читайте векторы и словари, которые возвращает C++.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        'Параметр `std::vector` принимает обычный массив. Вектор или словарь, который возвращает C++, приходит как объект с собственными методами.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` принимает `std::vector<double>`, и `main.js` передаёт ей массив. `split` возвращает `std::vector<std::string>`, который `m.toArray` превращает в массив; `m`\u00a0— модуль, которым завершается `initNative()`.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` возвращает `std::map<std::string, int>`, который читается через `get(key)` и `size()`. В Web Worker возвращённый вектор уже является обычным массивом; `toArray` принимает и то и другое, поэтому та же строка работает и там.',
    'Try it': 'Попробуйте',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'Разбейте предложение по пробелам и найдите слово, которого нет в `counts`.',
    'Tutorial: {title}': 'Учебник: {title}',
};
