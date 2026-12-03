// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Japanese, keyed by its English.
export default {
    Libraries: 'ライブラリ',
    'A C API from JavaScript': 'JavaScript から C API を使う',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind チュートリアルのレッスン {number} です。',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        'C ライブラリ自身の関数を JavaScript から呼び出します。ハンドル、出力引数、定数も扱います。',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'C ライブラリ自身の関数は、そのまま呼び出せます。ハンドル、出力引数、定数も渡せます。',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` は `sqlite3 **` を通してデータベースを返します。`allocPointer(1)` がそのポインターの領域を確保し、`readPointerAt` がそれをハンドルとして読み戻します。以降の呼び出しは、そのハンドルを `sqlite3 *` として受け取ります。`SQLITE_OK` は `#define` で、`main.js` がインポートしているのでバインドされます。',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` は C の `NULL` を表します。ここでは、`sqlite3_exec` が省略できるコールバックと 2 つのポインターに使っています。データベースを自動で閉じるものはありません。C API の後始末は、ここでの `sqlite3_close` のように手作業で行います。',
    'Try it': '試してみる',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        'もう 1 回 `sqlite3_exec` を呼んで 3 行追加し、`sqlite3_changes` をもう一度出力してみましょう。',
    'Tutorial: {title}': 'チュートリアル：{title}',
};
