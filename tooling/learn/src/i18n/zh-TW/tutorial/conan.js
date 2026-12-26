// The tutorial's "A Conan package" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Libraries: '函式庫',
    'A Conan package': '一個 Conan 套件',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'Use a C or C++ library from ConanCenter by naming it in the config.': '在設定中寫出名稱，就能使用 ConanCenter 上的 C 或 C++ 函式庫。',
    "ConanCenter's C and C++ libraries are a line of config away: `conan:zlib/zlib.h` is zlib's header from its Conan package.":
        '只要一行設定，就能用上 ConanCenter 的 C 和 C++ 函式庫：`conan:zlib/zlib.h` 就是 zlib 的 Conan 套件中的標頭檔。',
    "`crossbind.config.js` names the package and its version, and crossbind has Conan build it for the platform. `main.js` imports from the header with `conan:` before the package's name, and the functions it names are bound.":
        '`crossbind.config.js` 寫出套件及其版本，crossbind 會讓 Conan 為目標平台建置它。`main.js` 會在套件名稱前加上 `conan:`，從標頭檔匯入，而它指名的函式就會被綁定。',
    'That suits a package with a C API. A C++ library that is all templates binds nothing by itself: include it from your own C++, as [A library in your C++](/tutorial/zstd/) does. [ConanCenter](/guide/conan/) covers both.':
        '這適合提供 C API 的套件。完全由樣板構成的 C++ 函式庫本身不會綁定任何內容：請從你自己的 C++ include 它，就像[在 C++ 中使用函式庫](/tutorial/zstd/)那樣。[ConanCenter](/guide/conan/) 介紹了這兩種情況。',
    'Try it': '試試看',
    'Ask `compressBound` about 10 bytes and about a million, and see how little the overhead grows.':
        '分別問 `compressBound` 10 個位元組和一百萬個位元組的情況，看看額外負擔增加得多麼少。',
    'Tutorial: {title}': '教學：{title}',
};
