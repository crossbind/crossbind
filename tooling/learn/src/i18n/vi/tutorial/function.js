// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    Start: 'Bắt đầu',
    'A function': 'Một hàm',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Declare a function in a C++ header and call it from JavaScript.':
        'Khai báo một hàm trong file header C++ và gọi nó từ JavaScript.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind đọc file header C++ của bạn và tạo binding cho những gì nó khai báo: không cần code kết nối và không cần file binding.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` khai báo hai hàm và `native.cpp` định nghĩa chúng. `main.js` import chúng từ file header như mọi module, và `await initNative()` tải code native một lần.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'Mỗi lời gọi có một `await`: theo mặc định, ứng dụng trình duyệt chạy module trong một Web Worker, nơi mọi lời gọi trả về một promise. Trên thread của trang trong Playground, `await` không thay đổi gì, nên cùng một code chạy được ở cả hai nơi.',
    'Try it': 'Thử ngay',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        'Chào một người khác và cộng hai số khác. Một thay đổi bên dưới các import của `main.js` chạy ngay lập tức; một thay đổi trong C++ hoặc trong các import sẽ được biên dịch trước.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
