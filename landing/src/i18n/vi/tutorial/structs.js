// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': 'Struct và enum',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'Struct có trường public và scoped enum, dùng từ JavaScript.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        'Các trường public của một struct trở thành property, và mọi thành viên của một enum đều có mặt theo tên.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` tạo một `Point` có cả hai trường bằng 0. Một trường là một property: `await at.x` đọc nó và `at.x = 1` ghi nó. `step` nhận điểm theo giá trị, nên C++ làm việc trên một bản sao và trả về một điểm mới.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        'Các thành viên của `enum class Direction` là `Direction.North`, `Direction.East` và tiếp theo, và chúng được truyền thẳng vào C++. Một trường kiểu số, `bool` hoặc `std::string` là một property; trường kiểu vector hoặc class cần phương thức truy cập.',
    'Try it': 'Thử ngay',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'Đi vòng quanh hình vuông theo chiều ngược lại. Không có `turnLeft`: hãy gọi `turnRight` ba lần.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
