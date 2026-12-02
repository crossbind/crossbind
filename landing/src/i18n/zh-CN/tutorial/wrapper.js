// The tutorial's "A class around a C API" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Libraries: '库',
    'A class around a C API': '用类封装 C API',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Wrap a C API in a small C++ class so JavaScript gets an object instead of pointers.':
        '把 C API 封装在一个小小的 C++ 类中，让 JavaScript 得到的是对象而不是指针。',
    'A few lines of C++ turn a C API into a class: the constructor opens, the destructor closes, and a status code becomes an exception.':
        '几行 C++ 就能把 C API 变成一个类：构造函数负责打开，析构函数负责关闭，状态码则变成异常。',
    '`database.h` includes `sqlite3.h` and keeps the `sqlite3 *` private, so JavaScript sees no pointer. `await new Database()` opens the database, `run` executes a statement, and `delete()` runs the destructor, which closes it.':
        '`database.h` 包含了 `sqlite3.h`，并把 `sqlite3 *` 设为 private，所以 JavaScript 看不到任何指针。`await new Database()` 打开数据库，`run` 执行一条语句，`delete()` 运行析构函数，由它关闭数据库。',
    'This is the pattern for whatever the generator does not bind as it is, and for an API you want shaped for JavaScript. [Wrapping what does not fit](/guide/bindings/#wrapper) has more of it.':
        '对于生成器无法直接绑定的任何内容，以及你希望按 JavaScript 习惯来设计的 API，都可以采用这种模式。更多内容见[封装不适用的部分](/guide/bindings/#wrapper)。',
    'Try it': '试一试',
    'Run a statement with a typo in it inside a `try`, and print the error the class throws.':
        '在 `try` 中运行一条有拼写错误的语句，并打印这个类抛出的错误。',
    'Tutorial: {title}': '教程：{title}',
};
