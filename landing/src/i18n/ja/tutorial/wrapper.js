// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Libraries: 'ライブラリ',
    'A class around a C API': 'C API を包むクラス',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        'C API を小さな C++ のクラスで包み、JavaScript がポインターではなくオブジェクトを受け取れるようにします。',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        '数行の C++ で、C API をクラスにできます。コンストラクターが開き、デストラクターが閉じ、ステータスコードは例外になります。',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` は `sqlite3.h` をインクルードし、`sqlite3 *` を private にしているので、JavaScript からポインターは見えません。`await new Database()` でデータベースを開き、`run` で文を実行し、`delete()` でデストラクターを実行してデータベースを閉じます。',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        'これは、ジェネレーターがそのままではバインドしないものや、JavaScript 向けの形にしたい API に使うパターンです。詳しくは[合わないものをラップする](/guide/bindings/#wrapper)を参照してください。',
    'Try it': '試してみる',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        '`try` の中で、タイプミスのある文を実行し、クラスが投げるエラーを出力してみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
