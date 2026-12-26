// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: '콜백',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Pass a JavaScript function to C++ and let C++ call it.': 'C++에 JavaScript 함수를 넘기고 C++가 호출하게 하세요.',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'C++는 넘겨받은 JavaScript 함수를 호출할 수 있습니다. 함수 포인터 매개변수가 JavaScript 함수를 받습니다.',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown`은 함수 포인터인 `Visitor`를 받아 숫자마다 한 번씩 호출하고, `applyTwice`는 콜백이 반환하는 값을 씁니다. C++에 넘긴 함수는 `releaseCallback`이 해제할 때까지 모듈의 슬롯 하나를 차지합니다.',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'JavaScript 함수는 Web Worker로 넘어갈 수 없습니다. 콜백을 넘기는 앱은 모듈을 페이지 스레드에 두며, `useWorker: false`가 바로 그것을 요청합니다. 플레이그라운드는 어차피 그곳에서 실행됩니다.',
    'Try it': '해 보기',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        '`applyTwice`에 값을 제곱하는 함수를 넘기고, 5부터 카운트다운해 보세요.',
    'Tutorial: {title}': '자습서: {title}',
};
