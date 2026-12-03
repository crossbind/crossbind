// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'vector と map',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        '配列を C++ の vector に渡し、C++ が返す vector と map を読みます。',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        '`std::vector` の引数には通常の配列を渡せます。C++ が返す vector や map は、独自のメソッドを持つオブジェクトとして届きます。',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` は `std::vector<double>` を受け取り、`main.js` は配列を渡します。`split` は `std::vector<std::string>` を返し、`m.toArray` がそれを配列に変換します。`m` は `initNative()` が解決するモジュールです。',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` は `std::map<std::string, int>` を返し、`get(key)` と `size()` で読みます。Web Worker の中では、返された vector はすでに通常の配列です。`toArray` はどちらも受け取るので、同じ行がそこでも動きます。',
    'Try it': '試してみる',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        '文をスペースで分割し、`counts` にない単語を調べてみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
