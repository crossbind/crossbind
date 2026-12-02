// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Start: '入门',
    'A function': '一个函数',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Declare a function in a C++ header and call it from JavaScript.': '在 C++ 头文件中声明一个函数，并从 JavaScript 中调用它。',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind 会读取你的 C++ 头文件，并绑定其中声明的内容：无需胶水代码，也无需绑定文件。',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` 声明了两个函数，`native.cpp` 定义了它们。`main.js` 像导入普通模块一样从头文件中导入它们，`await initNative()` 会加载一次原生代码。',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        '每次调用前都有 `await`：浏览器应用默认在 Web Worker 中运行模块，此时每次调用都会返回 Promise。在演练场的页面线程上，`await` 不会改变任何东西，所以同样的代码在两种情况下都能运行。',
    'Try it': '试一试',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        '向另一个人问好，再把另外两个数相加。`main.js` 中导入语句下方的改动会立即运行；对 C++ 或导入语句的改动则会先编译。',
    'Tutorial: {title}': '教程：{title}',
};
