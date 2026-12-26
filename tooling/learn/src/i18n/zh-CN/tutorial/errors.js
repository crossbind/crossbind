// The tutorial's "Optional values and exceptions" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    'C++': 'C++',
    'Optional values and exceptions': '可选值与异常',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'An empty std::optional and a thrown C++ exception, as JavaScript sees them.':
        'JavaScript 眼中的空 std::optional 和抛出的 C++ 异常。',
    'An empty `std::optional` arrives as no value, and a C++ exception as an `Error`.':
        '空的 `std::optional` 传到 JavaScript 时没有值，C++ 异常则变成 `Error`。',
    '`indexOf` returns a `std::optional<int>`: the index when the letter is there, and no value when the optional is empty, which `??` replaces with a default. Its `char` parameter takes a one-letter string.':
        '`indexOf` 返回 `std::optional<int>`：字母存在时返回其索引；可选值为空时则没有值，`??` 会用默认值替代它。它的 `char` 参数接受单个字母的字符串。',
    "`parsePercent` throws a `std::out_of_range`, and `main.js` catches it as an `Error`. On the web its message is the exception's type followed by its text.":
        '`parsePercent` 会抛出 `std::out_of_range`，`main.js` 把它作为 `Error` 捕获。在 Web 上，错误信息是异常的类型，后面跟着它的文本。',
    'Try it': '试一试',
    "Add `'abc'` to the list: `std::stoi` throws an exception of its own. Then look for a letter that occurs twice.":
        "把 `'abc'` 加入列表：`std::stoi` 会抛出它自己的异常。然后查找一个出现两次的字母。",
    'Tutorial: {title}': '教程：{title}',
};
