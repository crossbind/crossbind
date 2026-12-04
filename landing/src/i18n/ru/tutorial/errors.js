// The tutorial's "Optional values and exceptions" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    'C++': 'C++',
    'Optional values and exceptions': 'Необязательные значения и исключения',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'An empty std::optional and a thrown C++ exception, as JavaScript sees them.':
        'Пустой std::optional и выброшенное исключение C++ глазами JavaScript.',
    'An empty `std::optional` arrives as no value, and a C++ exception as an `Error`.':
        'Пустой `std::optional` приходит как отсутствие значения, а исключение C++\u00a0— как `Error`.',
    '`indexOf` returns a `std::optional<int>`: the index when the letter is there, and no value when the optional is empty, which `??` replaces with a default. Its `char` parameter takes a one-letter string.':
        '`indexOf` возвращает `std::optional<int>`: индекс, если буква есть, и отсутствие значения, если optional пуст,\u00a0— его `??` заменяет значением по умолчанию. Её параметр `char` принимает строку из одной буквы.',
    "`parsePercent` throws a `std::out_of_range`, and `main.js` catches it as an `Error`. On the web its message is the exception's type followed by its text.":
        '`parsePercent` выбрасывает `std::out_of_range`, и `main.js` перехватывает его как `Error`. В вебе его сообщение\u00a0— тип исключения, за которым следует его текст.',
    'Try it': 'Попробуйте',
    "Add `'abc'` to the list: `std::stoi` throws an exception of its own. Then look for a letter that occurs twice.":
        "Добавьте в список `'abc'`: `std::stoi` выбросит собственное исключение. Затем поищите букву, которая встречается дважды.",
    'Tutorial: {title}': 'Учебник: {title}',
};
