// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Libraries: '函式庫',
    'A class around a C API': '用類別包裝 C API',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        '把 C API 包裝在一個小小的 C++ 類別中，讓 JavaScript 拿到的是物件而不是指標。',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        '幾行 C++ 就能把 C API 變成類別：建構子負責開啟，解構子負責關閉，狀態碼則會變成例外。',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` include 了 `sqlite3.h`，並把 `sqlite3 *` 設為 private，所以 JavaScript 看不到任何指標。`await new Database()` 會開啟資料庫，`run` 執行一個陳述式，`delete()` 則會執行解構子，由它關閉資料庫。',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        '對於產生器無法直接綁定的任何內容，以及你希望依照 JavaScript 習慣設計的 API，都可以採用這種模式。更多內容請參閱[包裝不適用的部分](/guide/bindings/#wrapper)。',
    'Try it': '試試看',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        '在 `try` 中執行一個有拼字錯誤的陳述式，並印出這個類別拋出的錯誤。',
    'Tutorial: {title}': '教學：{title}',
};
