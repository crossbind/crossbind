// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Vietnamese, keyed by its English.
export default {
    Runtime: 'Runtime',
    'Worker and page thread': 'Worker và thread của trang',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} Bài {number} trong hướng dẫn tương tác của crossbind.',
    'Where the native module runs in a browser, and what that changes for a call.':
        'Nơi module native chạy trong trình duyệt, và điều đó thay đổi gì cho một lời gọi.',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'Ứng dụng trình duyệt chạy module trong một Web Worker trừ khi nó yêu cầu khác. Điều đó quyết định một lời gọi trả về gì và trang có phải chờ hay không.',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'Playground chạy module trên chính thread của trang. Trong khi `slowSum` chạy, không có gì khác trên trang chạy: bộ hẹn giờ trong `main.js` không bao giờ nhích. Trong worker, cùng lời gọi đó trả về một promise ngay lập tức và trang vẫn rảnh.',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'Đó là lý do mọi lời gọi trong hướng dẫn này đều có `await`. `initNative({ useWorker: false })` giữ module trên thread của trang, nơi các lời gọi trả về giá trị và có thể truyền callback; xem [Chế độ worker](/reference/js/init-native/#worker).',
    'Try it': 'Thử ngay',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        'Bỏ `await` khỏi `slowSum` và in `sum`. Ở đây nó vẫn là một số; trong worker, nó sẽ là một promise.',
    'Tutorial: {title}': 'Hướng dẫn tương tác: {title}',
};
