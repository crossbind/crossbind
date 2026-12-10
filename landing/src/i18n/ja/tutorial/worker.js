// The tutorial's "Worker and page thread" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Runtime: 'ランタイム',
    'Worker and page thread': 'ワーカーとページスレッド',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Where the native module runs in a browser, and what that changes for a call.':
        'ブラウザーでネイティブモジュールがどこで動くか、そしてそれが呼び出しに何をもたらすか。',
    'A browser app runs the module in a Web Worker unless it asks otherwise. That decides what a call returns and whether the page waits.':
        'ブラウザーのアプリは、別の指定がない限り、モジュールを Web Worker で実行します。それによって、呼び出しが何を返すか、ページが待たされるかが決まります。',
    "The playground runs the module on the page's own thread. While `slowSum` runs, nothing else on the page does: the timer in `main.js` never ticks. In a worker the same call returns a promise at once and the page stays free.":
        'プレイグラウンドは、モジュールをページ自身のスレッドで実行します。`slowSum` の実行中は、ページのほかのものは何も動きません。`main.js` のタイマーも一度も進みません。ワーカーでは、同じ呼び出しがすぐに Promise を返し、ページは自由に動けます。',
    'That is why every call in this tutorial has an `await`. `initNative({ useWorker: false })` keeps the module on the page thread, where calls return values and callbacks can be passed; see [Worker mode](/reference/js/init-native/#worker).':
        'このチュートリアルのすべての呼び出しに `await` が付いているのはそのためです。`initNative({ useWorker: false })` はモジュールをページスレッドに置きます。そこでは呼び出しが値を返し、コールバックも渡せます。[ワーカーモード](/reference/js/init-native/#worker)を参照してください。',
    'Try it': '試してみる',
    'Take the `await` off `slowSum` and print `sum`. Here it is still a number; in a worker it would be a promise.':
        '`slowSum` から `await` を外して `sum` を出力してみましょう。ここでは数値のままですが、ワーカーでは Promise になります。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
