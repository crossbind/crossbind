// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Chinese (Taiwan), keyed by its English.
export default {
    Runtime: '執行階段',
    'The cost of a call': '一次呼叫的成本',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教學第 {number} 課。',
    'What a call into native code costs, measured, and why one call beats many.': '呼叫原生程式碼的成本（附實測數據），以及為什麼一次呼叫勝過多次呼叫。',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        '呼叫原生程式碼的成本，比在原生程式碼內部呼叫還高。帶著整個工作跨越一次邊界，而不是每個項目各跨越一次。',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        '`main.js` 的前後兩半都會把 1 到 50,000 的數字相加。前一半為每個數字呼叫一次 `add`；後一半則用一次 `sumTo` 呼叫把迴圈交給 C++。工作量相同，兩次計時之間的差距，就是 50,000 次跨越邊界的成本。',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        '在 Web Worker 中，每次跨越邊界也是傳給另一個執行緒的一則訊息，所以差距會成倍擴大。而且原生程式碼並不是天生就比較快：對小型工作來說，跨越邊界的成本可能比它省下的還多，所以要像這個範例一樣實際測量。',
    'Try it': '試試看',
    'Halve and double `count`, and watch how each timing follows.': '把 `count` 減半、再加倍，觀察兩次計時如何跟著變化。',
    'Your project': '你的專案',
    '`{create}` starts a project of your own. From there:': '`{create}` 會建立一個你自己的專案。接下來：',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[快速入門](/guide/quick-start/)：在新專案或現有專案中使用 crossbind。',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[C++](/guide/cpp/)：所有型別、指標和緩衝區、常數和記憶體。',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) 和 [crates.io](/guide/crates-io/)：Rust 檔案和 crate。',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[函式庫](/extensions/#libraries)：現成的 C 和 C++ 函式庫，從 SQLite 到 GDAL。',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[應用程式](/guide/apps/)：把同樣的頁面和原生程式碼做成桌面和手機應用程式。',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/)、[設定](/reference/config/crossbind-config/)和 [CLI](/reference/cli/)：`initNative()`、`crossbind.config.js` 和命令列。',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Playground](/playground/)：所有範例都可以自由修改，還有更多套件。',
    'Tutorial: {title}': '教學：{title}',
};
