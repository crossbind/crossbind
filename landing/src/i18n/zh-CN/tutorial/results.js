// The tutorial's "Option and Result" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Rust: 'Rust',
    'Option and Result': 'Option 与 Result',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    "Rust's Option and Result as null and thrown errors in JavaScript.":
        'Rust 的 Option 和 Result，在 JavaScript 中是 null 和抛出的错误。',
    '`None` arrives as `null`, and an `Err` as a thrown `Error`.': '`None` 会变成 `null`，`Err` 会变成抛出的 `Error`。',
    '`first_long_word` returns an `Option<String>`: the word, or `null` for `None`. An `Option` parameter works the other way round, taking `null` or `undefined` as `None`.':
        '`first_long_word` 返回 `Option<String>`：要么是单词，要么是表示 `None` 的 `null`。`Option` 参数则反过来，把 `null` 或 `undefined` 当作 `None`。',
    "`parse_score` returns a `Result`. An `Ok` crosses as its value, and an `Err` is thrown as an `Error` whose message is the error's text. A panic arrives as an `Error` too, but the module is unusable after it: treat one as a crash.":
        '`parse_score` 返回 `Result`。`Ok` 以其值的形式传递，`Err` 则作为 `Error` 抛出，错误信息就是该错误的文本。panic 也会变成 `Error`，但之后模块就无法再使用：请把它当作崩溃处理。',
    'Try it': '试一试',
    "Ask for a word of at least 2 letters, and add `'100'` and `'-1'` to the list.":
        "查找至少有 2 个字母的单词，并把 `'100'` 和 `'-1'` 加入列表。",
    'Tutorial: {title}': '教程：{title}',
};
