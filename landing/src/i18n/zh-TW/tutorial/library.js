// The tutorial's "A library" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Start: '入門',
    'A library': '一個函式庫',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Add a ready-made library to a project and call it from JavaScript.': '把一個現成的函式庫加入專案，並從 JavaScript 呼叫它。',
    'A ready-made library is a package. The project names it as a dependency and imports its header like one of its own.':
        '現成的函式庫就是一個套件。專案把它列為依賴套件，並像匯入自己的標頭檔一樣匯入它的標頭檔。',
    "This project has no C++ of its own. `crossbind.config.js` lists SQLite's package, a crossbind library from npm, and `main.js` imports two functions from its header. The library comes prebuilt.":
        '這個專案沒有自己的 C++ 程式碼。`crossbind.config.js` 列出了 SQLite 的套件（一個來自 npm 的 crossbind 函式庫），`main.js` 則從它的標頭檔匯入兩個函式。這個函式庫是預編譯好的。',
    "A library's header binds only the functions you import by name, so a large header costs nothing until you use it. [Libraries](/extensions/#libraries) lists the ready-made ones, and the [later lessons](/tutorial/zstd/) use a crate and a Conan package too.":
        '函式庫的標頭檔只會綁定你依名稱匯入的函式，所以在你使用之前，再大的標頭檔也沒有任何成本。[函式庫](/extensions/#libraries)頁面列出了現成的函式庫，[後面的課程](/tutorial/zstd/)還會用到 crate 和 Conan 套件。',
    'Try it': '試試看',
    'Take the semicolon off `sql`, or open a quote and leave it open, and ask again whether the statement is complete.':
        '拿掉 `sql` 結尾的分號，或加上一個沒有閉合的引號，然後再問一次這個陳述式是否完整。',
    'Tutorial: {title}': '教學：{title}',
};
