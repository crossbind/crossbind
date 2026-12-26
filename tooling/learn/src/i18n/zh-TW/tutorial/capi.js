// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Libraries: '函式庫',
    'A C API from JavaScript': '從 JavaScript 呼叫 C API',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        '從 JavaScript 直接呼叫 C 函式庫自己的函式：handle、輸出參數和常數。',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'C 函式庫自己的函式可以原樣呼叫。它的 handle（控制代碼）、輸出參數和常數也都能傳遞。',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` 透過 `sqlite3 **` 回傳資料庫。`allocPointer(1)` 會為這個指標保留空間，`readPointerAt` 再把它當成 handle 讀回來，之後的呼叫會把這個 handle 當成 `sqlite3 *` 接收。`SQLITE_OK` 是一個 `#define`，它之所以被綁定，是因為 `main.js` 匯入了它。',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` 代表 C 的 `NULL`，這裡用於 `sqlite3_exec` 可以不提供的回呼函式和兩個指標。沒有任何東西會替你關閉資料庫：使用 C API 時要手動清理，就像這裡的 `sqlite3_close` 所做的。',
    'Try it': '試試看',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        '再用一次 `sqlite3_exec` 插入三列資料，然後再次印出 `sqlite3_changes`。',
    'Tutorial: {title}': '教學：{title}',
};
