// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': 'Структуры и enum',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'Структуры с публичными полями и перечисления с областью видимости в JavaScript.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        'Публичные поля структуры становятся свойствами, а каждый член перечисления доступен по имени.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()` создаёт `Point` с обоими полями, равными нулю. Поле\u00a0— это свойство: `await at.x` читает его, а `at.x = 1` записывает. `step` принимает точку по значению, поэтому C++ работает с копией и возвращает новую.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        'Члены `enum class Direction`\u00a0— это `Direction.North`, `Direction.East` и так далее, и они передаются прямо в C++. Поле числового типа, `bool` или `std::string`\u00a0— это свойство; полю типа вектора или класса нужны методы доступа.',
    'Try it': 'Попробуйте',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        'Обойдите квадрат в другую сторону. `turnLeft` нет: вызовите `turnRight` три раза.',
    'Tutorial: {title}': 'Учебник: {title}',
};
