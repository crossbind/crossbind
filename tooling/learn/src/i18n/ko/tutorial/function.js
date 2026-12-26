// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Start: '시작하기',
    'A function': '함수',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Declare a function in a C++ header and call it from JavaScript.': 'C++ 헤더 파일에 함수를 선언하고 JavaScript에서 호출하세요.',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind는 C++ 헤더 파일을 읽고 그 안에 선언된 것을 바인딩합니다. 글루 코드도 바인딩 파일도 필요 없습니다.',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h`가 함수 두 개를 선언하고 `native.cpp`가 이를 정의합니다. `main.js`는 다른 모듈처럼 헤더 파일에서 함수를 가져오며, `await initNative()`가 네이티브 코드를 한 번 불러옵니다.',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        '호출마다 `await`가 붙습니다. 브라우저 앱은 기본적으로 Web Worker에서 모듈을 실행하며, 그곳에서는 모든 호출이 Promise를 반환합니다. 플레이그라운드의 페이지 스레드에서는 `await`가 아무것도 바꾸지 않으므로, 같은 코드가 양쪽에서 실행됩니다.',
    'Try it': '해 보기',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        '다른 사람에게 인사하고 다른 두 숫자를 더해 보세요. `main.js`의 import 아래쪽을 바꾸면 바로 실행되고, C++나 import를 바꾸면 먼저 컴파일합니다.',
    'Tutorial: {title}': '자습서: {title}',
};
