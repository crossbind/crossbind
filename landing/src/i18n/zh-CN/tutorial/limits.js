// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': '无法绑定的内容',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        'crossbind 会舍弃的 C++ 内容（例如模板和按类型区分的重载），以及如何封装它们。',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind 绑定的是 C++ 的一个子集。超出范围的内容会被直接舍弃，不会报错，而一个小小的封装就能把它找回来。',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "模板没有单一的类型，所以 `larger` 不会被绑定；而包装它的普通函数 `largerInt` 会被绑定。重载按参数个数区分：`describe(7, 'km')` 可以使用，但接受 `std::string` 的那个重载与接受 `int` 的参数个数相同，因此无法调用到。",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        '同样会被舍弃的还有：private 成员、运算符、第二个基类，以及数组或结构体类型的字段。涉及它不认识的类型（例如 `std::pair`）的函数，会在调用时失败。规则见 [C++ 绑定](/guide/bindings/#rules)。',
    'Try it': '试一试',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "调用 `describe('seven', 'km')` 并阅读错误信息：是哪个重载做出了响应？",
    'Tutorial: {title}': '教程：{title}',
};
