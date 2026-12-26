// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    Libraries: 'Thư viện',
    'A Conan package': 'Một package Conan',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Use a C or C++ library from ConanCenter by naming it in the config.':
        'Dùng một thư viện C hoặc C++ từ ConanCenter bằng cách nêu tên nó trong cấu hình.',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        'Các thư viện C và C++ của ConanCenter chỉ cách bạn một dòng cấu hình: `conan:zlib/zlib.h` là file header của zlib từ package Conan của nó.',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` nêu package và phiên bản của nó, và crossbind nhờ Conan build nó cho nền tảng. `main.js` import từ file header với `conan:` đứng trước tên package, và các hàm mà nó nêu tên sẽ có binding.',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        'Cách này phù hợp với package có C API. Một thư viện C++ toàn template thì tự nó không tạo binding nào: hãy include nó từ code C++ của bạn, như [Thư viện trong C++](/tutorial/zstd/) làm. [ConanCenter](/guide/conan/) nói về cả hai trường hợp.',
    'Try it': 'Thử ngay',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        'Hỏi `compressBound` về 10 byte và về một triệu byte, và xem phần chi phí thêm tăng ít thế nào.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
