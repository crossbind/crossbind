// The tutorial's "Optional values and exceptions" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    'C++': 'C++',
    'Optional values and exceptions': 'optional な値と例外',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'An empty std::optional and a thrown C++ exception, as JavaScript sees them.':
        '空の std::optional と、投げられた C++ の例外が、JavaScript からどう見えるか。',
    'An empty `std::optional` arrives as no value, and a C++ exception as an `Error`.':
        '空の `std::optional` は値なしとして、C++ の例外は `Error` として届きます。',
    '`indexOf` returns a `std::optional<int>`: the index when the letter is there, and no value when the optional is empty, which `??` replaces with a default. Its `char` parameter takes a one-letter string.':
        '`indexOf` は `std::optional<int>` を返します。文字があればそのインデックスを、optional が空なら値なしを返し、値なしは `??` でデフォルト値に置き換えます。`char` の引数には 1 文字の文字列を渡します。',
    "`parsePercent` throws a `std::out_of_range`, and `main.js` catches it as an `Error`. On the web its message is the exception's type followed by its text.":
        '`parsePercent` は `std::out_of_range` を投げ、`main.js` はそれを `Error` として捕捉します。Web では、メッセージは例外の型名とそれに続くテキストです。',
    'Try it': '試してみる',
    "Add `'abc'` to the list: `std::stoi` throws an exception of its own. Then look for a letter that occurs twice.":
        "リストに `'abc'` を加えてみましょう。`std::stoi` が独自の例外を投げます。次に、2 回出てくる文字を探してみましょう。",
    'Tutorial: {title}': 'チュートリアル：{title}',
};
