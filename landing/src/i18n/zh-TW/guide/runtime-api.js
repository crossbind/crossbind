// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Runtime API': 'Runtime API',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) 的完整說明：它從哪裡來、它接受的每個選項，以及它解析得到的模組。',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` 會啟動原生執行階段，並解析為模組。每個產生的模組都會匯出它，呼叫一次就能服務應用程式的所有原生匯入。它的選項都是執行時的選擇：除了建置的 `env` 之外，`crossbind.config.js` 不會影響它。',
    'The 30-second model': '30 秒了解原理',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        '在建置時，`crossbind build`（或你的打包工具外掛）會依照 `crossbind.config.js` 的設定編譯原生程式碼。在執行時，你的應用程式會呼叫一次 `initNative()`；它完成後，所有綁定都已就緒。',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        '在 Promise 完成之前，具名匯入的值都是 `null`。在執行階段啟動之後匯入的模組，會在載入後立即綁定。',
    'Where it comes from': '它從哪裡來',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        '使用打包工具外掛時，可以從你已經匯入的任何標頭檔、`.rs` 檔案、`cargo:` crate 或 `conan:` 標頭檔匯入它：它們匯出的都是同一個函式。第一次呼叫會啟動執行階段，並綁定所有匯入的模組。之後的呼叫會解析為同一個模組，並忽略傳入的選項。',
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        '不使用打包工具時，請從輸出資料夾（`paths.output`，這裡是 `dist`）匯入建置好的載入器，並呼叫它的預設匯出。Node.js 和邊緣執行環境的建置還會為每個執行階段寫出一個 ES 模組，匯出 `initNative` 和所有已綁定的名稱：`node/wasm.mjs`、`node/napi.mjs` 和 `edge/wasm.mjs`。在一般頁面上，用 `<script>` 標籤載入瀏覽器載入器後，就會定義全域的 `initNative`。',
    Options: '選項',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'wasm 的三種執行環境（瀏覽器、Node.js 和邊緣）接受相同的選項，但預設值不同。執行環境會忽略它用不到的選項。',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        '瀏覽器：在 Web Worker 中執行模組，所以每次呼叫都會回傳 Promise（[worker 模式](#worker)）。OPFS 需要它。',
    '`true` where `Worker` exists, as in every browser': '在有 `Worker` 的環境中為 `true`（所有瀏覽器都是如此）',
    'Browser, worker mode: the script the worker starts from.': '瀏覽器，worker 模式：worker 啟動時載入的腳本。',
    'the loader script': '載入器腳本',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        '瀏覽器：把來源私有檔案系統掛載到 `/opfs`，只在 worker 內部。請參閱[檔案](/guide/filesystem/)。',
    '`true` in an `mt` browser build, `false` in an `st` one': '在 `mt` 瀏覽器建置中為 `true`，在 `st` 建置中為 `false`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        '原生行程的環境變數，會合併並覆寫建置中的環境變數。值中的 `_CROSSBIND_DATA_PATH_` 會變成資料目錄。',
    "the build's `env`": '建置的 `env`',
    'Receives each line the C++ writes to stdout.': '接收 C++ 寫到 stdout 的每一行。',
    '`console.debug` with a `wasm stdout:` prefix': '加上 `wasm stdout:` 前綴的 `console.debug`',
    'Receives each line written to stderr.': '接收寫到 stderr 的每一行。',
    '`console.error` with a `wasm stderr:` prefix': '加上 `wasm stderr:` 前綴的 `console.error`',
    'Runs once the runtime is ready, before the promise resolves.': '在執行階段就緒後、Promise 完成之前執行一次。',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        '將你手上已有的模組實例化，而不是去擷取 `.wasm`。邊緣執行環境需要它；`dist/edge/wasm.mjs` 會幫你傳入。',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        '載入器尋找 `.wasm`、資料和 worker 檔案的位置：一個 URL、一個根路徑，或一個相對於頁面的路徑。',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        '打包工具的基礎路徑；在一般頁面上為 `/`；在 Node.js 中為載入器所在的資料夾',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        '`path` 下的檔名。打包工具外掛會自行設定它們，並忽略你的設定。',
    "the build's file names": '建置的檔名',
    'Function options do not cross into a worker': '函式類型的選項無法傳進 worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        '使用 `useWorker: true` 時，`logHandler`、`errorHandler`、`onRuntimeInitialized` 和 `getWasmFunction` 都會被忽略：函式無法傳送給 worker，所以 worker 會使用預設的前綴寫入日誌。需要它們時，請傳入 `useWorker: false`。',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Node-API 附加元件（在桌面平台上使用 `-e node`）接受三個選項：',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        '環境變數。在這裡傳入的值會取代行程本身的值；來自建置的值則永遠不會取代。',
    'Where the addon is.': '附加元件所在的位置。',
    'next to the loader, or in its platform package': '載入器旁邊，或它的平台套件中',
    'The data folder. It cannot change once the addon has started.': '資料目錄。附加元件啟動後就無法再變更。',
    '`data/` next to the loader': '載入器旁邊的 `data/`',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        '在 React Native 上，`initNative()` 不接受任何選項；套用的是建置的 `env`。',
    'The module': '模組',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'Promise 會解析為模組：其中包括已綁定的類別、函式、列舉和常數（和具名匯入取得的值相同），以及以下輔助函式：',
    'Returns a bound `std::vector` as an array. Every runtime.': '把已綁定的 `std::vector` 以陣列回傳。適用於所有執行環境。',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        '把陣列以已綁定的 vector 回傳；接受類別本身或它的名稱。適用於所有執行環境。',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'Emscripten 虛擬檔案系統，在邊緣執行環境中位於記憶體中。僅限 wasm 建置：瀏覽器、Node.js 和邊緣執行環境。',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        '以 `Uint8Array` 回傳檔案；以 `[{ path, size }]` 回傳遞迴列出的清單。適用於瀏覽器和 Node.js 的 wasm 建置。',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'OPFS 和記憶體中的掛載，以及使用者選取的檔案；請參閱[檔案](/guide/filesystem/)。僅限瀏覽器。',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        '當 C++ 接受 `std::vector` 時，在 worker 模式下，一般陣列在每次呼叫時都會轉換。在其他情況下，只有函式和建構子才會轉換，所以傳給方法時請使用 `toVector(...)`。',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        '綁定了指標的模組還會匯出指標輔助函式（`cstring`、`allocBuffer`、`readBuffer` 等）；請參閱 [C++](/guide/bindings/#pointers)。每個標頭檔模組還會匯出 `AllSymbols`，也就是已啟動的模組本身；匯入它會綁定該標頭檔的所有函式。',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        '呼叫拋出的 C++ 例外會以 `Error` 的形式送達 JavaScript；請參閱[例外](/guide/bindings/#exceptions)。',
    'Worker mode': 'Worker 模式',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        '在瀏覽器中，除非傳入 `useWorker: false`，否則模組會在 Web Worker 中執行。這時，每次呼叫、每次 `new`，以及你讀取的每個值（包括常數和欄位）都會回傳 Promise：',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': '呼叫會回傳',
    'the value': '值本身',
    'a promise of it': '該值的 Promise',
    '`new X(...)` returns': '`new X(...)` 會回傳',
    'the instance': '實例',
    'a promise: write `await new X(...)`': 'Promise：請寫成 `await new X(...)`',
    'A returned `std::vector`': '回傳的 `std::vector`',
    'a vector object': 'vector 物件',
    'a plain array': '一般陣列',
    'A JavaScript function passed to C++': '傳給 C++ 的 JavaScript 函式',
    works: '可以使用',
    'cannot cross into the worker': '無法傳進 worker',
    'Function options of `initNative`': '`initNative` 的函式類型選項',
    apply: '生效',
    ignored: '被忽略',
    'A path under `/opfs`': '`/opfs` 下的路徑',
    throws: '拋出例外',
    'works while `fs.opfs` is on and the browser supports OPFS': '在 `fs.opfs` 開啟且瀏覽器支援 OPFS 時可以使用',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "請在 `crossbind.config.js` 中設定 `dts: 'promise'`，讓產生的型別也回傳 Promise。",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()` 會停止 worker，它還沒回應的呼叫會以 `AbortError` 遭到拒絕：頁面就是這樣停止仍在執行的呼叫。下一次 `initNative()` 會啟動一個新的 worker。',
    'Logging and environment': '日誌與環境',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        '根據預設，stdout 的每一行會輸出到 `console.debug`，stderr 的每一行會輸出到 `console.error`，前綴分別是 `wasm stdout:` 和 `wasm stderr:`。若要把它們傳送到你自己的日誌記錄器，請讓模組留在頁面執行緒上：',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        '執行時 `env` 的值都是字串，會合併並覆寫建置在 `targetSpecs` 中宣告的 `env`（[資料檔案](/guide/assets/#env)）。值中的 `_CROSSBIND_DATA_PATH_` 會變成資料目錄：在瀏覽器和邊緣執行環境中為 `/crossbind`，在 Node.js 中為載入器旁邊的 `data/`。',
    'Object lifetime': '物件生命週期',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        '當垃圾回收器回收 C++ 物件的 handle（控制代碼）時，這個物件就會被釋放，而回收的時機不受你控制。在瀏覽器、Node.js 以及 React Native 0.88 或更新版本中都是如此。`.delete()` 會立即釋放它：當物件持有檔案、socket 或大量記憶體時，以及對於在迴圈中建立的物件，請呼叫它。在 React Native 0.88 之前的版本中，`.delete()` 是唯一的方法。',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        '函式庫透過原始指標回傳的物件或記憶體仍歸函式庫所有：請用函式庫自己的函式釋放它。',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        '在瀏覽器和 Node.js 的 wasm 建置中，`initNative.terminate()` 會捨棄模組（在 worker 模式下還會停止 worker），所以下一次 `initNative()` 會啟動一個新的模組。Node-API 附加元件無法卸載：下一次呼叫會解析為同一個模組，它的原生狀態保持不變。',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind 會在 `.crossbind/types/`、`.crossbind/rust-crates/types/` 和 `.crossbind/conan/types/` 下，為每個原生匯入寫出宣告。安裝共用的設定並繼承一次即可（需要 TypeScript 5.5 或更新版本）：',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "從 C++ 標頭檔產生時，類別會取得有型別的建構子、欄位和方法；其他名稱為 `any`，`initNative` 回傳 `Promise<unknown>`。在 worker 模式下，請設定 `dts: 'promise'`，讓每個產生的回傳型別都是 `Promise`。建構子的型別仍是同步的，因為 TypeScript 沒有非同步建構子：但仍請寫成 `await new X()`。",
    'Common pitfalls': '常見陷阱',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '在 `crossbind.config.js` 中寫 `useWorker: true` 不會有任何效果：執行時的選項要傳給 `initNative()`。',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '瀏覽器中出現 `x.method is not a function`，通常表示某個 `new X()` 的 Promise 從未被 await。',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function`（在 worker 中則是 `crossbind: GDALVersionInfo is not bound in the native module`）：只透過模組物件存取的依賴套件標頭檔函式，也需要具名匯入；請參閱[函式庫的標頭檔會綁定什麼](/guide/bindings/#imports)。',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        '從頁面執行緒掛載 `/opfs/...` 會拋出例外；`fs.opfs` 關閉時，任何 `/opfs` 路徑也都會拋出例外。',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` 在開發伺服器中可以正常運作，但如果伺服器沒有傳送 COOP/COEP 標頭，在正式環境中就會失敗；請參閱[執行緒與 worker](/guide/threading/)。",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        '邊緣執行環境沒有 Web Worker：沒有 `useWorker`、沒有 OPFS，也沒有 `mt`。',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        '完整參考：[init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) 和 [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md)。',
};
