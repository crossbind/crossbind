// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'vector 与 map',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        '把数组传给 C++ 的 vector，并读取 C++ 返回的 vector 和 map。',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        '`std::vector` 参数接受普通数组。C++ 返回的 vector 或 map 会变成一个带有自己方法的对象。',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` 接受 `std::vector<double>`，`main.js` 传给它一个数组。`split` 返回 `std::vector<std::string>`，`m.toArray` 会把它变成数组；`m` 是 `initNative()` 解析得到的模块。',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` 返回 `std::map<std::string, int>`，用 `get(key)` 和 `size()` 读取。在 Web Worker 中，返回的 vector 本身已经是普通数组；`toArray` 两者都接受，所以同一行代码在那里也能运行。',
    'Try it': '试一试',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.': '按空格拆分一个句子，再查找一个不在 `counts` 中的单词。',
    'Tutorial: {title}': '教程：{title}',
};
