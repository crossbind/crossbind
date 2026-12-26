// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'vector 與 map',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        '把陣列傳給 C++ 的 vector，並讀取 C++ 回傳的 vector 和 map。',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        '`std::vector` 參數接受一般的陣列。C++ 回傳的 vector 或 map 會變成一個有自己方法的物件。',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` 接受 `std::vector<double>`，`main.js` 傳給它一個陣列。`split` 回傳 `std::vector<std::string>`，`m.toArray` 會把它轉成陣列；`m` 是 `initNative()` 解析出的模組。',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` 回傳 `std::map<std::string, int>`，可以用 `get(key)` 和 `size()` 讀取。在 Web Worker 中，回傳的 vector 本來就是一般的陣列；`toArray` 兩者都接受，所以同一行程式碼在那裡也能運作。',
    'Try it': '試試看',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.': '依空格拆分一個句子，再查詢一個不在 `counts` 中的單字。',
    'Tutorial: {title}': '教學：{title}',
};
