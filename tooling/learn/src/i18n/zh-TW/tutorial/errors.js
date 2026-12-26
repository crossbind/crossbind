// The tutorial's "Optional values and exceptions" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++': 'C++',
    'Optional values and exceptions': '可選值與例外',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'An empty std::optional and a thrown C++ exception, as JavaScript sees them.':
        'JavaScript 眼中的空 std::optional 與拋出的 C++ 例外。',
    'An empty `std::optional` arrives as no value, and a C++ exception as an `Error`.':
        '空的 `std::optional` 傳到 JavaScript 時沒有值，C++ 例外則會變成 `Error`。',
    '`indexOf` returns a `std::optional<int>`: the index when the letter is there, and no value when the optional is empty, which `??` replaces with a default. Its `char` parameter takes a one-letter string.':
        '`indexOf` 回傳 `std::optional<int>`：字母存在時是它的索引；可選值為空時則沒有值，`??` 會以預設值取代它。它的 `char` 參數接受只有一個字母的字串。',
    "`parsePercent` throws a `std::out_of_range`, and `main.js` catches it as an `Error`. On the web its message is the exception's type followed by its text.":
        '`parsePercent` 會拋出 `std::out_of_range`，`main.js` 則把它當成 `Error` 捕捉。在 Web 上，錯誤訊息是例外的型別，後面接著它的文字。',
    'Try it': '試試看',
    "Add `'abc'` to the list: `std::stoi` throws an exception of its own. Then look for a letter that occurs twice.":
        "把 `'abc'` 加進清單：`std::stoi` 會拋出它自己的例外。然後找一個出現兩次的字母。",
    'Tutorial: {title}': '教學：{title}',
};
