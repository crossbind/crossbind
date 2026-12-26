// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: 'コールバック',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Pass a JavaScript function to C++ and let C++ call it.': 'JavaScript の関数を C++ に渡し、C++ から呼び出させます。',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'C++ は、渡された JavaScript の関数を呼び出せます。関数ポインターの引数に関数を渡します。',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` は関数へのポインターである `Visitor` を受け取り、数ごとに 1 回それを呼び出します。`applyTwice` はコールバックが返す値を使います。C++ に渡した関数は、`releaseCallback` で解放するまで、モジュール内のスロットを 1 つ占有します。',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'JavaScript の関数は Web Worker には渡せません。コールバックを渡すアプリはモジュールをページスレッドに置きます。これを指定するのが `useWorker: false` です。プレイグラウンドはいずれにしてもページスレッドで動きます。',
    'Try it': '試してみる',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        '値を 2 乗する関数を `applyTwice` に渡し、5 からカウントダウンしてみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
