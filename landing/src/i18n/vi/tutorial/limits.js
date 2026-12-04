// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': 'Thứ không tạo binding',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'Phần C++ mà crossbind bỏ qua, như template và overload theo kiểu, và cách bọc nó lại.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind tạo binding cho một tập con của C++. Những gì nằm ngoài sẽ bị bỏ qua mà không báo lỗi, và một wrapper nhỏ sẽ đưa nó trở lại.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "Một template không có một kiểu duy nhất, nên `larger` không có binding; `largerInt`, một hàm thường bọc nó, thì có. Các overload được phân biệt theo số lượng đối số: `describe(7, 'km')` hoạt động, nhưng overload nhận `std::string` có cùng số đối số với overload nhận `int` nên không gọi tới được.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        'Cũng bị bỏ qua: thành viên private, toán tử, class cơ sở thứ hai, và các trường mảng hoặc struct. Một hàm dùng kiểu mà nó không biết, như `std::pair`, sẽ lỗi khi được gọi. [Binding C++](/guide/bindings/#rules) có các quy tắc.',
    'Try it': 'Thử ngay',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "Gọi `describe('seven', 'km')` và đọc lỗi: overload nào đã trả lời?",
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
