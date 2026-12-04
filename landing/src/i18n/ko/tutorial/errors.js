// The tutorial's "Optional values and exceptions" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    'C++': 'C++',
    'Optional values and exceptions': '선택적 값과 예외',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'An empty std::optional and a thrown C++ exception, as JavaScript sees them.':
        'JavaScript가 보는 빈 std::optional과 C++에서 던진 예외.',
    'An empty `std::optional` arrives as no value, and a C++ exception as an `Error`.':
        '빈 `std::optional`은 값 없음으로, C++ 예외는 `Error`로 도착합니다.',
    '`indexOf` returns a `std::optional<int>`: the index when the letter is there, and no value when the optional is empty, which `??` replaces with a default. Its `char` parameter takes a one-letter string.':
        '`indexOf`는 `std::optional<int>`를 반환합니다. 글자가 있으면 인덱스를, optional이 비어 있으면 값 없음을 반환하며, 값 없음은 `??` 연산자가 기본값으로 바꿉니다. `char` 매개변수는 한 글자짜리 문자열을 받습니다.',
    "`parsePercent` throws a `std::out_of_range`, and `main.js` catches it as an `Error`. On the web its message is the exception's type followed by its text.":
        '`parsePercent`는 `std::out_of_range`를 던지고, `main.js`가 이를 `Error`로 잡습니다. 웹에서 그 메시지는 예외의 타입 뒤에 텍스트가 이어진 것입니다.',
    'Try it': '해 보기',
    "Add `'abc'` to the list: `std::stoi` throws an exception of its own. Then look for a letter that occurs twice.":
        "목록에 `'abc'`를 추가하세요. `std::stoi`가 자체 예외를 던집니다. 그런 다음 두 번 나오는 글자를 찾아 보세요.",
    'Tutorial: {title}': '자습서: {title}',
};
