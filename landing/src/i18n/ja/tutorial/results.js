// The tutorial's "Option and Result" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Rust: 'Rust',
    'Option and Result': 'Option と Result',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    "Rust's Option and Result as null and thrown errors in JavaScript.":
        'Rust の Option と Result を、JavaScript の null と投げられるエラーとして扱います。',
    '`None` arrives as `null`, and an `Err` as a thrown `Error`.': '`None` は `null` として、`Err` は投げられた `Error` として届きます。',
    '`first_long_word` returns an `Option<String>`: the word, or `null` for `None`. An `Option` parameter works the other way round, taking `null` or `undefined` as `None`.':
        '`first_long_word` は `Option<String>` を返します。単語か、`None` なら `null` です。`Option` の引数は逆向きに働き、`null` や `undefined` を `None` として受け取ります。',
    "`parse_score` returns a `Result`. An `Ok` crosses as its value, and an `Err` is thrown as an `Error` whose message is the error's text. A panic arrives as an `Error` too, but the module is unusable after it: treat one as a crash.":
        '`parse_score` は `Result` を返します。`Ok` はその値として渡り、`Err` は、エラーのテキストをメッセージとする `Error` として投げられます。パニックも `Error` として届きますが、その後モジュールは使えなくなります。パニックはクラッシュとして扱ってください。',
    'Try it': '試してみる',
    "Ask for a word of at least 2 letters, and add `'100'` and `'-1'` to the list.":
        "2 文字以上の単語を求め、リストに `'100'` と `'-1'` を加えてみましょう。",
    'Tutorial: {title}': 'チュートリアル：{title}',
};
