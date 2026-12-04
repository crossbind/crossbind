// The tutorial's "Inheritance" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    'C++': 'C++',
    Inheritance: '상속',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'C++ class hierarchies and virtual methods, used from JavaScript.': 'JavaScript에서 사용하는 C++ 클래스 계층과 가상 메서드.',
    'A class hierarchy keeps its shape in JavaScript: a derived object goes wherever its base class is expected.':
        '클래스 계층은 JavaScript에서도 모양을 유지합니다. 파생 객체는 기본 클래스가 필요한 곳 어디에나 들어갈 수 있습니다.',
    "`Circle` and `Square` derive from `Shape`, whose `area` is virtual. `largerArea` takes two `Shape` references; handed a `Circle` and a `Square`, each call to `area()` runs that class's own code, as it would in C++.":
        '`Circle`과 `Square`는 `Shape`에서 파생되며, 이 클래스의 `area`는 가상 메서드입니다. `largerArea`는 `Shape` 참조 두 개를 받습니다. `Circle`과 `Square`를 넘기면 `area()` 호출마다 C++에서처럼 해당 클래스 자체의 코드가 실행됩니다.',
    'A class binds with one base; a second base class is left out. The hierarchy itself stays in C++: a JavaScript class cannot extend `Shape` to override its methods.':
        '클래스는 기본 클래스 하나와 함께 바인딩되며, 두 번째 기본 클래스는 빠집니다. 계층 자체는 C++에 남습니다. JavaScript 클래스가 `Shape`를 상속해 메서드를 재정의할 수는 없습니다.',
    'Try it': '해 보기',
    'Find the radius at which the circle becomes the larger of the two.': '원이 둘 중 더 커지는 반지름을 찾아 보세요.',
    'Tutorial: {title}': '자습서: {title}',
};
