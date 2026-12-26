// The tutorial's "Structs and enums" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    'C++': 'C++',
    'Structs and enums': '구조체와 열거형',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Structs with public fields and scoped enums, used from JavaScript.':
        'JavaScript에서 사용하는, 공개 필드를 가진 구조체와 범위 지정 열거형.',
    'The public fields of a struct become properties, and every member of an enum is there by name.':
        '구조체의 공개 필드는 속성이 되고, 열거형의 모든 멤버는 이름으로 접근할 수 있습니다.',
    '`await new Point()` makes a `Point` with both fields at zero. A field is a property: `await at.x` reads it and `at.x = 1` writes it. `step` takes the point by value, so C++ works on a copy and returns a new one.':
        '`await new Point()`는 두 필드가 모두 0인 `Point`를 만듭니다. 필드는 속성입니다. `await at.x`가 읽고 `at.x = 1`이 씁니다. `step`은 점을 값으로 받으므로, C++는 사본에서 작업하고 새 점을 반환합니다.',
    'The members of `enum class Direction` are `Direction.North`, `Direction.East` and so on, and they pass straight into C++. A field of a number, a `bool` or a `std::string` is a property; one of vector or class type needs accessor methods.':
        '`enum class Direction`의 멤버는 `Direction.North`, `Direction.East` 등이며, C++에 그대로 전달됩니다. 숫자, `bool`, `std::string` 필드는 속성이 되고, 벡터나 클래스 타입의 필드에는 접근자 메서드가 필요합니다.',
    'Try it': '해 보기',
    'Walk the square the other way round. There is no `turnLeft`: call `turnRight` three times.':
        '정사각형을 반대 방향으로 돌아 보세요. `turnLeft`는 없으니 `turnRight`를 세 번 호출하세요.',
    'Tutorial: {title}': '자습서: {title}',
};
