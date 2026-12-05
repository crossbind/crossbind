// The tutorial's "Option and Result" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Rust: 'Rust',
    'Option and Result': 'Option 與 Result',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    "Rust's Option and Result as null and thrown errors in JavaScript.":
        'Rust 的 Option 和 Result，在 JavaScript 中是 null 和拋出的錯誤。',
    '`None` arrives as `null`, and an `Err` as a thrown `Error`.': '`None` 會變成 `null`，`Err` 會變成拋出的 `Error`。',
    '`first_long_word` returns an `Option<String>`: the word, or `null` for `None`. An `Option` parameter works the other way round, taking `null` or `undefined` as `None`.':
        '`first_long_word` 回傳 `Option<String>`：可能是單字，也可能是代表 `None` 的 `null`。`Option` 參數則反過來，把 `null` 或 `undefined` 當成 `None`。',
    "`parse_score` returns a `Result`. An `Ok` crosses as its value, and an `Err` is thrown as an `Error` whose message is the error's text. A panic arrives as an `Error` too, but the module is unusable after it: treat one as a crash.":
        '`parse_score` 回傳 `Result`。`Ok` 會以它的值傳遞，`Err` 則會以 `Error` 的形式拋出，錯誤訊息就是該錯誤的文字。panic 也會變成 `Error`，但之後模組就無法再使用：請把它當成程式崩潰處理。',
    'Try it': '試試看',
    "Ask for a word of at least 2 letters, and add `'100'` and `'-1'` to the list.":
        "查詢至少有 2 個字母的單字，並把 `'100'` 和 `'-1'` 加進清單。",
    'Tutorial: {title}': '教學：{title}',
};
