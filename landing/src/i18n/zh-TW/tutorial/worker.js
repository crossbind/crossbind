// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Runtime: '執行階段',
    'Worker and page thread': 'Worker 與頁面執行緒',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Where the native module runs in a browser, and what that changes for a call.': '原生模組在瀏覽器中的執行位置，以及這對呼叫有什麼影響。',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        '除非另外指定，瀏覽器應用程式會在 Web Worker 中執行模組。這決定了呼叫會回傳什麼，以及頁面是否需要等待。',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'Playground 會在頁面自己的執行緒上執行模組。`slowSum` 執行期間，頁面上的其他東西都無法執行：`main.js` 中的計時器一次也不會觸發。在 worker 中，同樣的呼叫會立即回傳 Promise，頁面也不會被卡住。',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        '這就是本教學中每次呼叫都有 `await` 的原因。`initNative({ useWorker: false })` 會讓模組留在頁面執行緒上，在那裡呼叫會直接回傳值，也可以傳遞回呼函式；請參閱 [Worker 模式](/reference/js/init-native/#worker)。',
    'Try it': '試試看',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        '拿掉 `slowSum` 前面的 `await`，然後印出 `sum`。在這裡它仍然是一個數字；在 worker 中則會是一個 Promise。',
    'Tutorial: {title}': '教學：{title}',
};
