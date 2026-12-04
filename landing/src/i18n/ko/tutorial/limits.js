// The tutorial's "What does not bind" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    'C++': 'C++',
    'What does not bind': '바인딩되지 않는 것',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'The C++ that crossbind leaves out, such as templates and overloads by type, and how to wrap it.':
        '템플릿과 타입별 오버로드처럼 crossbind가 빼놓는 C++, 그리고 그것을 감싸는 방법.',
    'crossbind binds a subset of C++. What falls outside is left out without an error, and a small wrapper brings it back.':
        'crossbind는 C++의 일부를 바인딩합니다. 그 밖의 것은 오류 없이 빠지며, 작은 래퍼로 되살릴 수 있습니다.',
    "A template has no single type, so `larger` does not bind; `largerInt`, a plain function over it, does. Overloads are told apart by their number of arguments: `describe(7, 'km')` works, but the `std::string` one has the same count as the `int` one and cannot be reached.":
        "템플릿에는 하나의 정해진 타입이 없으므로 `larger`는 바인딩되지 않지만, 이를 감싼 일반 함수 `largerInt`는 바인딩됩니다. 오버로드는 인수 개수로 구분됩니다. `describe(7, 'km')`는 동작하지만, `std::string` 오버로드는 `int` 오버로드와 인수 개수가 같아서 호출할 수 없습니다.",
    'Also left out: private members, operators, a second base class, and array or struct fields. A function over a type it does not know, such as `std::pair`, fails when called. [C++ bindings](/guide/bindings/#rules) has the rules.':
        '비공개 멤버, 연산자, 두 번째 기본 클래스, 배열이나 구조체 필드도 빠집니다. `std::pair`처럼 모르는 타입을 다루는 함수는 호출할 때 실패합니다. 규칙은 [C++ 바인딩](/guide/bindings/#rules)에 있습니다.',
    'Try it': '해 보기',
    "Call `describe('seven', 'km')` and read the error: which overload answered?":
        "`describe('seven', 'km')`를 호출하고 오류를 읽어 보세요. 어느 오버로드가 응답했나요?",
    'Tutorial: {title}': '자습서: {title}',
};
