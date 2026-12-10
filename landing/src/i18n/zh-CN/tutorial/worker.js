// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Runtime: '运行时',
    'Worker and page thread': 'worker 与页面线程',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Where the native module runs in a browser, and what that changes for a call.': '原生模块在浏览器中的运行位置，以及这对调用有什么影响。',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        '除非另行指定，浏览器应用会在 Web Worker 中运行模块。这决定了调用返回什么，以及页面是否需要等待。',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        '演练场在页面自己的线程上运行模块。`slowSum` 运行期间，页面上的其他任何东西都无法运行：`main.js` 中的计时器一次也不会触发。在 worker 中，同样的调用会立即返回 Promise，页面也不会被阻塞。',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        '这就是本教程中每次调用都有 `await` 的原因。`initNative({ useWorker: false })` 会让模块留在页面线程上，在那里调用直接返回值，也可以传递回调函数；参见 [Worker 模式](/reference/js/init-native/#worker)。',
    'Try it': '试一试',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        '去掉 `slowSum` 前的 `await`，然后打印 `sum`。在这里它仍然是一个数字；在 worker 中则会是一个 Promise。',
    'Tutorial: {title}': '教程：{title}',
};
