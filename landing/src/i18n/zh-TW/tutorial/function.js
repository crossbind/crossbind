// The tutorial's "A function" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Start: '入門',
    'A function': '一個函式',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Declare a function in a C++ header and call it from JavaScript.': '在 C++ 標頭檔中宣告一個函式，並從 JavaScript 呼叫它。',
    'crossbind reads your C++ header and binds what it declares: no glue code and no binding file.':
        'crossbind 會讀取你的 C++ 標頭檔，並綁定其中宣告的內容：不需要膠水程式碼，也不需要綁定檔。',
    '`native.h` declares two functions and `native.cpp` defines them. `main.js` imports them from the header like any module, and `await initNative()` loads the native code once.':
        '`native.h` 宣告了兩個函式，`native.cpp` 則定義了它們。`main.js` 像匯入任何模組一樣從標頭檔匯入它們，`await initNative()` 會載入一次原生程式碼。',
    "Each call has an `await`: a browser app runs the module in a Web Worker by default, where every call returns a promise. On the playground's page thread the `await` changes nothing, so the same code runs in both.":
        '每次呼叫都有一個 `await`：瀏覽器應用程式預設會在 Web Worker 中執行模組，這時每次呼叫都會回傳 Promise。在 Playground 的頁面執行緒上，`await` 不會改變任何事，所以同樣的程式碼在兩種情況下都能執行。',
    'Try it': '試試看',
    'Greet someone else and add two other numbers. A change below the imports of `main.js` runs at once; a change to the C++ or the imports compiles first.':
        '向另一個人打招呼，再把另外兩個數字相加。`main.js` 裡匯入陳述式以下的修改會立即執行；修改 C++ 或匯入陳述式時，則會先編譯。',
    'Tutorial: {title}': '教學：{title}',
};
