// The tutorial's "Vectors and maps" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    'C++': 'C++',
    'Vectors and maps': 'Vector và map',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Pass arrays to C++ vectors and read the vectors and maps C++ returns.':
        'Truyền mảng vào vector của C++ và đọc các vector và map mà C++ trả về.',
    'A `std::vector` parameter takes a plain array. A vector or a map that C++ returns arrives as an object with methods of its own.':
        'Một tham số `std::vector` nhận một mảng thông thường. Một vector hoặc map mà C++ trả về đến dưới dạng object có phương thức riêng.',
    '`mean` takes a `std::vector<double>` and `main.js` hands it an array. `split` returns a `std::vector<std::string>`, which `m.toArray` turns into an array; `m` is the module `initNative()` resolves to.':
        '`mean` nhận một `std::vector<double>` và `main.js` truyền cho nó một mảng. `split` trả về một `std::vector<std::string>`, mà `m.toArray` biến thành mảng; `m` là module mà `initNative()` resolve thành.',
    '`countWords` returns a `std::map<std::string, int>`, read with `get(key)` and `size()`. In a Web Worker a returned vector is a plain array already; `toArray` takes both, so the same line works there.':
        '`countWords` trả về một `std::map<std::string, int>`, đọc bằng `get(key)` và `size()`. Trong Web Worker, một vector được trả về đã là một mảng thông thường; `toArray` nhận cả hai, nên cùng dòng code đó hoạt động ở đó.',
    'Try it': 'Thử ngay',
    'Split a sentence on its spaces, and look up a word that is not in `counts`.':
        'Tách một câu theo các dấu cách, và tra một từ không có trong `counts`.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
