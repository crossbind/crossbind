// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: '回调',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'Pass a JavaScript function to C++ and let C++ call it.': '把 JavaScript 函数传给 C++，让 C++ 调用它。',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'C++ 可以调用你传给它的 JavaScript 函数：函数指针参数可以接受 JavaScript 函数。',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` 接受一个 `Visitor`（一个指向函数的指针），并对每个数字调用它一次；`applyTwice` 会使用回调函数的返回值。传给 C++ 的函数会在模块中占用一个槽位，直到 `releaseCallback` 释放它。',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'JavaScript 函数无法传入 Web Worker。传递回调函数的应用要让模块留在页面线程上，这正是 `useWorker: false` 的作用；演练场无论如何都在页面线程上运行。',
    'Try it': '试一试',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        '给 `applyTwice` 传一个求平方的函数，并从 5 开始倒数。',
    'Tutorial: {title}': '教程：{title}',
};
