// The tutorial's "A library in your C++" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Libraries: '函式庫',
    'A library in your C++': '在 C++ 中使用函式庫',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Include a ready-made library from your own C++ and expose a function of your own.':
        '在你自己的 C++ 中 include 一個現成的函式庫，並對外提供你自己的函式。',
    'A library is also there for your own C++: include its header and call it.':
        '函式庫也可以給你自己的 C++ 使用：include 它的標頭檔並呼叫它就可以了。',
    "`crossbind.config.js` lists zstd's package, a crossbind library, as a dependency. That puts `zstd.h` on the include path and links the library, so `native.h` uses it as any C++ project would.":
        '`crossbind.config.js` 把 zstd 的套件（一個 crossbind 函式庫）列為依賴套件。這樣 `zstd.h` 就會加入 include 路徑，函式庫也會被連結，所以 `native.h` 可以像任何 C++ 專案一樣使用它。',
    'JavaScript sees only the two functions the header defines. This is the way in for a library whose API is all templates, and for one you would rather keep behind a few functions of your own.':
        'JavaScript 只看得到標頭檔定義的兩個函式。對於 API 完全由樣板構成的函式庫，以及你寧可藏在自己幾個函式後面的函式庫，都可以用這種方式使用。',
    'Try it': '試試看',
    'Compress a text that repeats less, the alphabet say, and compare the two sizes.': '壓縮一段重複較少的文字（例如字母表），然後比較兩個大小。',
    'Tutorial: {title}': '教學：{title}',
};
