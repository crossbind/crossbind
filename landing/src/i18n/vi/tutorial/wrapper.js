// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    Libraries: 'Thư viện',
    'A class around a C API': 'Class bao quanh C API',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'Bọc một C API trong một class C++ nhỏ để JavaScript nhận một object thay vì con trỏ.',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        'Vài dòng C++ biến một C API thành một class: constructor mở, destructor đóng và một mã trạng thái trở thành exception.',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` include `sqlite3.h` và giữ `sqlite3 *` ở dạng private, nên JavaScript không thấy con trỏ nào. `await new Database()` mở cơ sở dữ liệu, `run` thực thi một câu lệnh, và `delete()` chạy destructor, nơi đóng nó lại.',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'Đây là cách làm cho bất cứ thứ gì mà trình tạo binding không tạo được nguyên như vậy, và cho một API mà bạn muốn định hình lại cho JavaScript. [Bọc những gì không phù hợp](/guide/bindings/#wrapper) có thêm chi tiết.',
    'Try it': 'Thử ngay',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        'Chạy một câu lệnh có lỗi chính tả bên trong một `try`, và in lỗi mà class throw ra.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
