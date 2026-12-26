// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Korean, keyed by its English.
export default {
    Runtime: '런타임',
    'Worker and page thread': '워커와 페이지 스레드',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} crossbind 자습서 {number}단계입니다.',
    'Where the native module runs in a browser, and what that changes for a call.':
        '브라우저에서 네이티브 모듈이 실행되는 곳과, 그것이 호출에 미치는 영향.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        '브라우저 앱은 따로 요청하지 않으면 Web Worker에서 모듈을 실행합니다. 이것이 호출이 무엇을 반환하는지와 페이지가 기다리는지를 결정합니다.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        '플레이그라운드는 페이지 자체의 스레드에서 모듈을 실행합니다. `slowSum`이 실행되는 동안 페이지의 다른 것은 아무것도 실행되지 않으며, `main.js`의 타이머도 전혀 움직이지 않습니다. 워커에서는 같은 호출이 바로 Promise를 반환하고 페이지는 자유롭게 남습니다.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        '그래서 이 자습서의 모든 호출에 `await`가 붙습니다. `initNative({ useWorker: false })`는 모듈을 페이지 스레드에 두며, 그곳에서는 호출이 값을 반환하고 콜백을 넘길 수 있습니다. [워커 모드](/reference/js/init-native/#worker)를 참고하세요.',
    'Try it': '해 보기',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        '`slowSum`에서 `await`를 빼고 `sum`을 출력하세요. 여기서는 여전히 숫자이지만, 워커에서는 Promise가 됩니다.',
    'Tutorial: {title}': '자습서: {title}',
};
