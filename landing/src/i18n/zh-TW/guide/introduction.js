// The guide's "Introduction" page (src/guide/pages/introduction.js) in Chinese (Taiwan), keyed by its English.
export default {
    Introduction: '簡介',
    'What crossbind does, what one import buys you, and where the output runs.': 'crossbind 能做什麼、一次匯入能帶來什麼，以及產物在哪裡執行。',
    'crossbind compiles C++ and Rust into WebAssembly, Node-API addons and native iOS and Android libraries, and hands them to JavaScript as an ordinary module. You import a header; the bindings are generated from it. The same sources also build into apps around a page of yours, and into executables that need no JavaScript.':
        'crossbind 把 C++ 和 Rust 編譯成 WebAssembly、Node-API 附加元件以及原生 iOS 和 Android 函式庫，並以一般模組的形式交給 JavaScript。你匯入一個標頭檔，綁定就從它產生。同樣的原始碼也能建置成包著你自己頁面的應用程式，以及不需要 JavaScript 的執行檔。',
    'No glue code, no second build system. Whatever the header declares (functions, classes, inheritance, overloads, vectors, maps, enums) shows up in JavaScript under the same names.':
        '不需要膠水程式碼，也不需要第二套建置系統。標頭檔宣告的一切（函式、類別、繼承、多載、vector、map、列舉）都會以相同的名稱出現在 JavaScript 中。',
    'One import, no glue': '一次匯入，不需膠水程式碼',
    'Put your C++ in `src/native` and import the header from JavaScript. Call `initNative()` once; after it resolves, everything the header declares is callable. In a browser the module runs in a Web Worker by default, so calls return promises.':
        '把你的 C++ 放在 `src/native` 中，然後從 JavaScript 匯入標頭檔。呼叫一次 `initNative()`；它完成後，標頭檔宣告的一切都可以呼叫。在瀏覽器中，模組預設在 Web Worker 中執行，因此呼叫會回傳 Promise。',
    'Rust works the same way: import a `.rs` file of the app, or a crates.io crate with `cargo:`. See [Rust](/guide/rust/).':
        'Rust 的用法相同：匯入應用程式中的 `.rs` 檔案，或用 `cargo:` 匯入 crates.io 上的 crate。請參閱 [Rust](/guide/rust/)。',
    'Libraries you do not have to build': '不必自己建置的函式庫',
    '16 C and C++ libraries ship prebuilt as `@crossbind/extension-<name>`: GDAL, OpenSSL, SQLite, GEOS, PROJ and more, built from upstream sources at pinned versions. Install the variant for your platform and import its header; only your own code, the bindings and the final link are compiled.':
        '16 個 C 和 C++ 函式庫以 `@crossbind/extension-<name>` 的形式預編譯發布：GDAL、OpenSSL、SQLite、GEOS、PROJ 等，都從固定版本的上游原始碼建置。安裝適合你平台的變體並匯入它的標頭檔；只有你自己的程式碼、綁定和最終連結需要編譯。',
    'One `initNative()` covers every header you import. More in [Prebuilt libraries](/guide/prebuilt-libraries/); every library is listed under [Libraries](/extensions/#libraries).':
        '一次 `initNative()` 就涵蓋你匯入的所有標頭檔。詳情請見[預編譯函式庫](/guide/prebuilt-libraries/)；所有函式庫都列在[函式庫](/extensions/#libraries)頁面中。',
    'The same import reaches two registries: a Rust crate from [crates.io](/guide/crates-io/) with `cargo:`, and a C or C++ package from [ConanCenter](/guide/conan/) with `conan:`.':
        '同樣的匯入方式還能連到兩個 registry：用 `cargo:` 匯入 [crates.io](/guide/crates-io/) 上的 Rust crate，用 `conan:` 匯入 [ConanCenter](/guide/conan/) 上的 C 或 C++ 套件。',
    'Where the output runs': '產物在哪裡執行',
    'What is produced': '產物',
    '[Browser](/guide/browser/)': '[瀏覽器](/guide/browser/)',
    'WebAssembly and a JavaScript loader, through your bundler': 'WebAssembly 和 JavaScript 載入器，經由你的打包工具產生',
    '[Node.js](/guide/node/)': '[Node.js](/guide/node/)',
    'WebAssembly, or a native Node-API addon': 'WebAssembly，或原生 Node-API 附加元件',
    '[Edge](/guide/edge/)': '[邊緣](/guide/edge/)',
    'WebAssembly for Cloudflare Workers, or a `wasi:http` component':
        '適用於 Cloudflare Workers 的 WebAssembly，或 `wasi:http` 元件',
    '[Electron](/guide/electron/)': '[Electron](/guide/electron/)',
    'The Node-API addon, loaded in the main process': 'Node-API 附加元件，在主行程中載入',
    '[Apps](/guide/apps/)': '[應用程式](/guide/apps/)',
    'A macOS, Linux, Windows, iOS or Android app around your page': '包著你頁面的 macOS、Linux、Windows、iOS 或 Android 應用程式',
    '[React Native](/guide/react-native/)': '[React Native](/guide/react-native/)',
    'Native iOS and Android code over JSI, no wasm': '透過 JSI 呼叫的原生 iOS 和 Android 程式碼，不使用 wasm',
    '[Executables](/guide/executables/)': '[執行檔](/guide/executables/)',
    'Native programs for macOS, Linux and Windows, or a WASI command': '適用於 macOS、Linux 和 Windows 的原生程式，或 WASI 指令',
    'Your JavaScript stays the same across these platforms; only the build target changes. Executables and `wasi:http` components run without a JavaScript host.':
        '在這些平台之間，你的 JavaScript 保持不變，改變的只有建置目標。執行檔和 `wasi:http` 元件不需要 JavaScript 宿主即可執行。',
    'What ends up in your bundle': '哪些東西會進入你的 bundle',
    'Only the code your imported headers reach is linked in: two functions of a large library cost those functions, not the whole library. Android is the exception: its builds link whole archives.':
        '只有你匯入的標頭檔用到的程式碼才會被連結進來：使用大型函式庫中的兩個函式，只需付出這兩個函式的大小，而不是整個函式庫。Android 是例外：它的建置會連結整個封存檔。',
    'What you can tune: [Performance and size](/guide/performance/).': '可以調整的部分：[效能與大小](/guide/performance/)。',
    'Two ways to use it': '兩種使用方式',
    '**Write C++ or Rust yourself.** Your own sources in `src/native`, imported by header. Best when the work belongs on the native side: a whole pipeline in one call.':
        '**自己撰寫 C++ 或 Rust。**你自己的原始碼放在 `src/native` 中，透過標頭檔匯入。最適合本來就該在原生端完成的工作：一次呼叫完成整個處理流程。',
    "**Call a prebuilt library from JavaScript.** Import the package's header and call it. The quickest start.":
        '**從 JavaScript 呼叫預編譯函式庫。**匯入套件的標頭檔並呼叫它。這是最快的起步方式。',
    'Both use the same `initNative()` and mix freely in one project.': '兩種方式使用同一個 `initNative()`，可以在同一個專案中自由混用。',
    'Build time and run time': '建置時與執行時',
    'Two files and one call set crossbind up, each read at its own time:': 'crossbind 由兩個檔案和一個呼叫來設定，它們各自在不同的時間被讀取：',
    "`crossbind.config.js`, read when you build, by `crossbind build` and your bundler's plugin: what to build, for which platforms, with which extensions. Every project has one: [crossbind.config.js](/reference/config/crossbind-config/).":
        '`crossbind.config.js`，在建置時由 `crossbind build` 和打包工具的外掛讀取：建置什麼、適用於哪些平台、使用哪些擴充功能。每個專案都有一個：[crossbind.config.js](/reference/config/crossbind-config/)。',
    '`initNative(opts)`, called when your app runs: the worker, the files and the environment the module starts with. Every app calls it: [initNative()](/reference/js/init-native/).':
        '`initNative(opts)`，在應用程式執行時呼叫：模組啟動時使用的 worker、檔案和環境。每個應用程式都會呼叫它：[initNative()](/reference/js/init-native/)。',
    '`library.recipe`, read when you build, only in a package that wraps a C or C++ library: [Library recipes](/reference/extension-api/libraries/).':
        '`library.recipe`，在建置時讀取，只存在於包裝 C 或 C++ 函式庫的套件中：[函式庫配方](/reference/extension-api/libraries/)。',
    "An option goes where it is read: `useWorker: true` in `crossbind.config.js` does nothing, as it is an option of `initNative()`. And `useWorker` and `threading: 'mt'` are separate choices: a worker without threads, or threads without a worker.":
        "選項要寫在讀取它的地方：在 `crossbind.config.js` 中寫 `useWorker: true` 不會有任何作用，因為它是 `initNative()` 的選項。另外，`useWorker` 和 `threading: 'mt'` 是彼此獨立的選擇：可以有 worker 而沒有執行緒，也可以有執行緒而沒有 worker。",
    'Why crossbind': '為什麼選擇 crossbind',
    'Beneath the header import, crossbind distributes native libraries for JavaScript runtimes: versioned packages, binaries per target, their dependencies, build recipes and runtime adapters.':
        '在標頭檔匯入的背後，crossbind 為 JavaScript 執行環境發布原生函式庫：附版本的套件、依目標建置的二進位檔、它們的依賴、建置配方和執行階段轉接器。',
    '**Target-aware distribution.** One package family carries WebAssembly, iOS, Android, desktop and WASI variants, and each build takes only the one for its target.':
        '**依目標發布。**一個套件家族包含 WebAssembly、iOS、Android、桌面和 WASI 變體，每次建置只取用符合目標的那一個。',
    '**Native dependency resolution.** Packages declare their native dependencies, so they are built and linked in the right order.':
        '**原生依賴解析。**套件會宣告自己的原生依賴，因此能以正確的順序建置和連結。',
    '**A reproducible package contract.** Library recipes pin upstream versions, source hashes and licenses.':
        '**可重現的套件約定。**函式庫配方固定了上游版本、原始碼雜湊和授權條款。',
    '**No hand-written binding glue.** Functions, classes, enums, containers and standard-library types bind from the header you already have.':
        '**不需手寫綁定膠水程式碼。**函式、類別、列舉、容器和標準函式庫型別都直接根據你已有的標頭檔綁定。',
    '**C++ and Rust.** Import your own sources, a `cargo:` crate or a native package the same way.':
        '**C++ 和 Rust。**以同樣的方式匯入你自己的原始碼、`cargo:` crate 或原生套件。',
    '**First-party integrations and libraries.** Bundler plugins rebuild only what changed, and prebuilt libraries bring GDAL, SQLite, OpenSSL, GEOS, PROJ and more.':
        '**官方整合與函式庫。**打包工具外掛只重新建置有變更的部分，預編譯的函式庫則帶來 GDAL、SQLite、OpenSSL、GEOS、PROJ 等函式庫。',
    'When you may not need it': '何時可能不需要它',
    'A narrower problem may have a simpler answer:': '範圍較小的問題可能有更簡單的解法：',
    "A Node.js project whose Node-API packages already do what it needs can keep them: one of crossbind's libraries is no reason by itself to replace them.":
        '如果 Node.js 專案的 Node-API 套件已經能滿足需要，就可以繼續使用它們：僅僅因為 crossbind 有對應的函式庫，並不構成替換它們的理由。',
    "An Electron app can stay on Electron and take its C++ through crossbind as a Node-API addon in its main process ([Electron](/guide/electron/)). A crossbind app runs its page in the system's webview, with no Node.js in it.":
        'Electron 應用程式可以繼續使用 Electron，並透過 crossbind 在主行程中以 Node-API 附加元件的形式使用 C++（[Electron](/guide/electron/)）。crossbind 應用程式在系統的 webview 中執行頁面，其中沒有 Node.js。',
    'A small C module for the browser alone may need only Emscripten.': '只用於瀏覽器的小型 C 模組可能只需要 Emscripten。',
    'A service your app calls may be simpler than shipping a large native library to every client.':
        '讓應用程式呼叫一個服務，可能比把大型原生函式庫發布到每個用戶端更簡單。',
    'Limits worth knowing': '值得了解的限制',
    'Browser OPFS needs `useWorker: true`: browsers give synchronous file access only in workers.':
        '瀏覽器中的 OPFS 需要 `useWorker: true`：瀏覽器只在 worker 中提供同步檔案存取。',
    "Browser multithread builds (`runtime: 'mt'`) need COOP/COEP headers in production. The thread pool has two workers by default; its size is configurable.":
        "瀏覽器多執行緒建置（`runtime: 'mt'`）在正式環境中需要 COOP/COEP 標頭。執行緒集區預設有兩個 worker，大小可以設定。",
    'Edge runtimes such as Cloudflare Workers run single-threaded with an in-memory filesystem: no workers, no OPFS.':
        'Cloudflare Workers 等邊緣執行環境以單執行緒執行，使用記憶體內的檔案系統：沒有 worker，也沒有 OPFS。',
    'Android builds link whole archives: unused code is not dropped there.': 'Android 建置會連結整個封存檔：未使用的程式碼不會被移除。',
    'iOS and macOS builds need Xcode on a Mac, and iOS also CocoaPods. Rust for those platforms needs a local cargo. WASI commands need wasmtime on PATH.':
        'iOS 和 macOS 建置需要在 Mac 上安裝 Xcode，iOS 還需要 CocoaPods。為這些平台建置 Rust 需要本機的 cargo。WASI 指令需要 PATH 中有 wasmtime。',
    'crossbind makes no general performance guarantee: speed depends on the workload, the runtime and the data that crosses the native boundary, and a hand-written loop in JIT JavaScript can match the same algorithm in Wasm. [Published comparisons](/compare/) include their method and raw results.':
        'crossbind 不做籠統的效能保證：速度取決於工作負載、執行環境，以及跨越原生邊界的資料；而經 JIT 編譯的 JavaScript 中手寫的迴圈，可以和 Wasm 中相同的演算法不相上下。[已發布的比較](/compare/)附有測量方法和原始資料。',
    'crossbind 2.0 is in beta: prereleases carry no compatibility guarantee until the first stable release.':
        'crossbind 2.0 仍處於 beta 階段：在第一個穩定版發布之前，發行前版本不提供相容性保證。',
    'Every option and default is in [Configuration](/reference/config/crossbind-config/), [Runtime API](/reference/js/init-native/) and [CLI](/reference/cli/).':
        '所有選項和預設值都在[設定](/reference/config/crossbind-config/)、[Runtime API](/reference/js/init-native/) 和 [CLI](/reference/cli/) 中。',
    'Where to next': '接下來',
    '[Quick start](/guide/quick-start/): from an empty folder to a running app.':
        '[快速入門](/guide/quick-start/)：從空資料夾到執行中的應用程式。',
    '[Tutorial](/tutorial/): short steps that run in your browser, with nothing to install.':
        '[教學](/tutorial/)：在瀏覽器中執行的簡短步驟，不需要安裝任何東西。',
    '[C++](/guide/cpp/): the rules your headers follow, and the type table.': '[C++](/guide/cpp/)：標頭檔要遵循的規則，以及型別對照表。',
    '[Troubleshooting](/guide/troubleshooting/): the most common errors and their fixes.':
        '[疑難排解](/guide/troubleshooting/)：最常見的錯誤及其修正方法。',
    Guide: '指南',
    Platform: '平台',
};
