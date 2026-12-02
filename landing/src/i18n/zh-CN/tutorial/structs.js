// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': '结构体与枚举',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Structs with public fields and scoped enums, used from JavaScript.': '在 JavaScript 中使用带 public 字段的结构体和限定作用域的枚举。',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        '结构体的 public 字段会变成属性，枚举的每个成员都可以按名称使用。',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` 会创建一个两个字段都为零的 `Point`。字段就是属性：`await at.x` 读取它，`at.x = 1` 写入它。`step` 按值接受点，因此 C++ 处理的是一个副本，并返回一个新的点。',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        '`enum class Direction` 的成员是 `Direction.North`、`Direction.East` 等，它们可以直接传入 C++。数字、`bool` 或 `std::string` 类型的字段是属性；vector 或类类型的字段则需要访问器方法。',
    'Try it': '试一试',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        '沿相反的方向绕正方形走一圈。没有 `turnLeft`：调用三次 `turnRight` 即可。',
    'Tutorial: {title}': '教程：{title}',
};
