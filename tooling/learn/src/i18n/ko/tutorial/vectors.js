// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': '벡터와 맵',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.': 'C++ 벡터에 배열을 넘기고, C++가 반환하는 벡터와 맵을 읽으세요.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        '`std::vector` 매개변수는 일반 배열을 받습니다. C++가 반환하는 벡터나 맵은 자체 메서드를 가진 객체로 도착합니다.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean`은 `std::vector<double>`을 받고, `main.js`가 여기에 배열을 넘깁니다. `split`은 `std::vector<std::string>`을 반환하며, `m.toArray`가 이를 배열로 바꿉니다. `m`은 `initNative()`가 이행되어 돌려주는 모듈입니다.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords`는 `std::map<std::string, int>`를 반환하며, 이는 `get(key)`와 `size()`로 읽습니다. Web Worker에서는 반환된 벡터가 이미 일반 배열입니다. `toArray`는 둘 다 받으므로, 같은 줄이 그곳에서도 동작합니다.',
    'Try it': '해 보기',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        '문장을 공백으로 나누고, `counts`에 없는 단어를 찾아 보세요.',
    'Tutorial: {title}': '자습서: {title}',
};
