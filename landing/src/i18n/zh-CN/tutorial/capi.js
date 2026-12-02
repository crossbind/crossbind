// The tutorial's "A C API from JavaScript" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Libraries: '库',
    'A C API from JavaScript': '从 JavaScript 调用 C API',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    "Call a C library's own functions from JavaScript: handles, out-parameters and constants.":
        '从 JavaScript 中直接调用 C 库自己的函数：句柄、输出参数和常量。',
    "A C library's own functions are callable as they are. Its handles, its out-parameters and its constants cross too.":
        'C 库自己的函数可以原样调用。它的句柄、输出参数和常量也都能传递。',
    '`sqlite3_open` returns the database through a `sqlite3 **`. `allocPointer(1)` makes room for that pointer and `readPointerAt` reads it back as a handle, which later calls take as their `sqlite3 *`. `SQLITE_OK` is a `#define`, bound because `main.js` imports it.':
        '`sqlite3_open` 通过 `sqlite3 **` 返回数据库。`allocPointer(1)` 为这个指针预留空间，`readPointerAt` 把它作为句柄读回来，之后的调用把这个句柄当作 `sqlite3 *` 参数接收。`SQLITE_OK` 是一个 `#define`，它之所以被绑定，是因为 `main.js` 导入了它。',
    '`null` stands for a C `NULL`, here for the callback and the two pointers `sqlite3_exec` can do without. Nothing closes the database for you: a C API is tidied up by hand, as `sqlite3_close` does here.':
        '`null` 表示 C 的 `NULL`，这里用于 `sqlite3_exec` 可以不提供的回调函数和两个指针。不会有任何东西替你关闭数据库：使用 C API 时需要手动清理，就像这里的 `sqlite3_close` 一样。',
    'Try it': '试一试',
    'Insert three more rows with another `sqlite3_exec` and print `sqlite3_changes` again.':
        '再用一次 `sqlite3_exec` 插入三行，然后再次打印 `sqlite3_changes`。',
    'Tutorial: {title}': '教程：{title}',
};
