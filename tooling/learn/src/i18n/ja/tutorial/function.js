// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Start: '入門',
    'A function': '関数',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Declare a function in a C++ header and call it from JavaScript.': 'C++ のヘッダーファイルで関数を宣言し、JavaScript から呼び出します。',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind は C++ のヘッダーファイルを読み、宣言されているものを JavaScript にバインドします。グルーコードもバインディングファイルも要りません。',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` が 2 つの関数を宣言し、`native.cpp` がそれらを定義します。`main.js` はほかのモジュールと同じようにヘッダーファイルから関数をインポートし、`await initNative()` がネイティブコードを 1 回だけ読み込みます。',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        'どの呼び出しにも `await` が付いています。ブラウザーのアプリはデフォルトでモジュールを Web Worker で実行し、そこではすべての呼び出しが Promise を返すからです。プレイグラウンドのページスレッドでは `await` は何も変えないので、同じコードがどちらでも動きます。',
    'Try it': '試してみる',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        '別の人にあいさつし、別の 2 つの数を足してみましょう。`main.js` のインポートより下の変更はすぐに実行され、C++ やインポートの変更は先にコンパイルされます。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
