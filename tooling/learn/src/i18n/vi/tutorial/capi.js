// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    Libraries: 'Thư viện',
    'A C API from JavaScript': 'C API từ JavaScript',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'Gọi chính các hàm của một thư viện C từ JavaScript: handle, tham số đầu ra và hằng số.',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'Các hàm của một thư viện C gọi được nguyên như vậy. Handle, tham số đầu ra và hằng số của nó cũng đi qua được.',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` trả về cơ sở dữ liệu qua một `sqlite3 **`. `allocPointer(1)` dành chỗ cho con trỏ đó và `readPointerAt` đọc lại nó dưới dạng handle, mà các lời gọi sau nhận làm `sqlite3 *`. `SQLITE_OK` là một `#define`, có binding vì `main.js` import nó.',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` đại diện cho `NULL` của C, ở đây cho callback và hai con trỏ mà `sqlite3_exec` không cần đến. Không có gì tự đóng cơ sở dữ liệu giúp bạn: một C API phải được dọn dẹp bằng tay, như `sqlite3_close` làm ở đây.',
    'Try it': 'Thử ngay',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'Chèn thêm ba hàng bằng một lời gọi `sqlite3_exec` khác và in lại `sqlite3_changes`.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
