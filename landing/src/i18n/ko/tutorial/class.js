// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Start: '시작하기',
    'A class': '클래스',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Declare a class in a C++ header and use it as a JavaScript class.': 'C++ 헤더 파일에 클래스를 선언하고 JavaScript 클래스로 사용하세요.',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'C++ 클래스는 JavaScript 클래스로 도착합니다. `new`가 생성자를 실행하고, 공개 메서드는 그대로 메서드가 됩니다.',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h`는 지난 단계와 같은 함수 아래에 `Counter`를 선언합니다. `await new Counter(41)`이 C++ 생성자를 실행하며, `increment`와 `value`는 공개 메서드이고, 비공개인 `current`는 C++ 안에 남습니다.',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        '객체는 C++에 있고, JavaScript는 그 객체의 핸들을 가집니다. 핸들이 사라지면 가비지 컬렉터가 객체를 해제하며, 더 일찍 해제하는 방법은 [객체 수명](/tutorial/lifetime/)에서 볼 수 있습니다.',
    'Try it': '해 보기',
    'Start a second counter at 100, increment it twice and print both values.':
        '두 번째 카운터를 100에서 시작해 두 번 증가시키고, 두 값을 모두 출력하세요.',
    'Tutorial: {title}': '자습서: {title}',
};
