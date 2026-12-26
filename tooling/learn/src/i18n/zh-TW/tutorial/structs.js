// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': '結構與列舉',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Structs with public fields and scoped enums, used from JavaScript.': '在 JavaScript 中使用帶有 public 欄位的結構，以及限定範圍的列舉。',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        '結構的 public 欄位會變成屬性，列舉的每個成員都可以依名稱使用。',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` 會建立一個兩個欄位都是零的 `Point`。欄位就是屬性：`await at.x` 讀取它，`at.x = 1` 寫入它。`step` 以傳值方式接受這個點，所以 C++ 處理的是一個副本，並回傳一個新的點。',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        '`enum class Direction` 的成員是 `Direction.North`、`Direction.East` 等等，它們可以直接傳進 C++。數字、`bool` 或 `std::string` 型別的欄位是屬性；vector 或類別型別的欄位則需要存取子方法。',
    'Try it': '試試看',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        '沿相反方向繞正方形走一圈。沒有 `turnLeft`：呼叫三次 `turnRight` 就可以了。',
    'Tutorial: {title}': '教學：{title}',
};
