// The tutorial's "Callbacks" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++': 'C++',
    Callbacks: '回呼函式',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Pass a JavaScript function to C++ and let C++ call it.': '把 JavaScript 函式傳給 C++，讓 C++ 呼叫它。',
    'C++ can call a JavaScript function you pass it: a function pointer parameter takes one.':
        'C++ 可以呼叫你傳給它的 JavaScript 函式：函式指標參數就可以接受 JavaScript 函式。',
    '`countdown` takes a `Visitor`, a pointer to a function, and calls it once for each number; `applyTwice` uses the value its callback returns. A function passed to C++ holds a slot in the module until `releaseCallback` frees it.':
        '`countdown` 接受一個 `Visitor`（指向函式的指標），並為每個數字呼叫它一次；`applyTwice` 會使用回呼函式回傳的值。傳給 C++ 的函式會在模組中佔用一個槽位，直到 `releaseCallback` 釋放它為止。',
    'A JavaScript function cannot cross into a Web Worker. An app that passes callbacks keeps the module on the page thread, which is what `useWorker: false` asks for; the playground runs there in any case.':
        'JavaScript 函式無法傳進 Web Worker。會傳遞回呼函式的應用程式要把模組留在頁面執行緒上，這正是 `useWorker: false` 的作用；Playground 無論如何都會在頁面執行緒上執行。',
    'Try it': '試試看',
    'Pass `applyTwice` a function that squares its value, and count down from 5.':
        '傳給 `applyTwice` 一個計算平方的函式，並從 5 開始倒數。',
    'Tutorial: {title}': '教學：{title}',
};
