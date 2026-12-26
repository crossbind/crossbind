// The tutorial's "Collections and bytes" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    Rust: 'Rust',
    'Collections and bytes': 'Коллекции и байты',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Rust vectors, maps and byte slices as JavaScript arrays, objects and typed arrays.':
        'Векторы, словари и срезы байтов Rust как массивы, объекты и типизированные массивы JavaScript.',
    'Rust collections cross as plain JavaScript values: a `Vec` is an array, a map with string keys is an object, and bytes are a `Uint8Array`.':
        'Коллекции Rust передаются как обычные значения JavaScript: `Vec`\u00a0— это массив, словарь со строковыми ключами\u00a0— объект, а байты\u00a0— `Uint8Array`.',
    '`sorted` takes an array and returns one, and `word_lengths` returns a `BTreeMap`, which arrives as an object keyed by its strings. Each is a deep copy: JavaScript and Rust share no collection.':
        '`sorted` принимает массив и возвращает массив, а `word_lengths` возвращает `BTreeMap`, который приходит как объект с ключами-строками. Каждое значение\u00a0— глубокая копия: у JavaScript и Rust нет общих коллекций.',
    '`invert` reads its `&[u8]` from a `Uint8Array` and returns a `Vec<u8>`, which arrives as a new `Uint8Array`. `&[f64]` and `Vec<f64>` cross the same way, as a `Float64Array`.':
        '`invert` читает свой `&[u8]` из `Uint8Array` и возвращает `Vec<u8>`, который приходит как новый `Uint8Array`. `&[f64]` и `Vec<f64>` передаются так же, как `Float64Array`.',
    'Try it': 'Попробуйте',
    'Sort another list, then invert the inverted bytes to get the first array back.':
        'Отсортируйте другой список, затем инвертируйте инвертированные байты, чтобы получить исходный массив.',
    'Tutorial: {title}': 'Учебник: {title}',
};
