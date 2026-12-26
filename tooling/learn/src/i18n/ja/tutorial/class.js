// The tutorial's "A class" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Start: '入門',
    'A class': 'クラス',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Declare a class in a C++ header and use it as a JavaScript class.':
        'C++ のヘッダーファイルでクラスを宣言し、JavaScript のクラスとして使います。',
    'A C++ class arrives as a JavaScript class: `new` runs its constructor and its public methods are methods.':
        'C++ のクラスは JavaScript のクラスとして届きます。`new` でコンストラクターが実行され、public メソッドはそのままメソッドになります。',
    "`native.h` declares `Counter` under a function like the last lesson's. `await new Counter(41)` runs the C++ constructor; `increment` and `value` are its public methods, and `current`, being private, stays inside C++.":
        '`native.h` は、前のレッスンと同じような関数の下に `Counter` を宣言しています。`await new Counter(41)` は C++ のコンストラクターを実行します。`increment` と `value` は public メソッドで、`current` は private なので C++ の中にとどまります。',
    'The object lives in C++ and JavaScript holds a handle to it. The garbage collector frees it once the handle is gone; [Object lifetime](/tutorial/lifetime/) shows how to free it sooner.':
        'オブジェクトは C++ の中にあり、JavaScript はそのハンドルを持ちます。ハンドルがなくなるとガベージコレクターがオブジェクトを解放します。もっと早く解放する方法は[オブジェクトのライフタイム](/tutorial/lifetime/)で説明しています。',
    'Try it': '試してみる',
    'Start a second counter at 100, increment it twice and print both values.':
        '2 つ目のカウンターを 100 から始め、2 回インクリメントして、両方の値を出力してみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
