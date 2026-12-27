// The reference's "Module" page (src/reference/pages/js/module.js) in Chinese (Taiwan), keyed by its English.
export default {
    Module: '模組',
    'The object initNative resolves with: its bound names and its helpers.': 'initNative 解析所得的物件：其中已綁定的名稱及其輔助函式。',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        '`initNative()` 解析所得的內容：已綁定的函式和類別，以及用來傳入和傳出資料與檔案的輔助函式。',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        '`initNative()` 的 Promise 會解析為模組：其中包括已綁定的類別、函式、列舉和常數（和具名匯入取得的值相同），以及這些輔助函式。在 wasm 建置中，它就是 Emscripten 模組。',
    Helpers: '輔助函式',
    'Returns a bound `std::vector` as an array. Every runtime.': '把已綁定的 `std::vector` 以陣列回傳。適用於所有執行環境。',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        '把陣列以已綁定的 vector 回傳；接受類別本身或它的名稱。適用於所有執行環境。',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'Emscripten 虛擬檔案系統，例如 `FS.mkdir` 和 `FS.writeFile`，在邊緣執行環境中位於記憶體中。僅限 wasm 建置：瀏覽器、Node.js 和邊緣執行環境。在 `st` 建置中，它無法存取 `/opfs`，而 C++ 和下方的輔助函式可以。',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.': '以 `Uint8Array` 回傳檔案。適用於瀏覽器和 Node.js 的 wasm 建置。',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        '以 `[{ path, size }]` 回傳 `start` 下的每個檔案。適用於瀏覽器和 Node.js 的 wasm 建置。',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.": "`'/opfs'` 或 `'/memfs'`，取決於選項。僅限瀏覽器。",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        '檢查路徑，並在無法使用 OPFS 時把它移到 `/memfs`。僅限瀏覽器。',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        '建立一個新資料夾 `<start>/<app>/automounted/<random>`（連同其上層資料夾），並回傳它的路徑。僅限瀏覽器。',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        '把 `File` 物件（例如 `<input type=file>` 給出的物件）以串流方式寫入檔案系統，放在 `parent` 下，沒有時則放在 `getRandomPath()` 下，並以每個檔案的路徑解析。僅限瀏覽器；請參閱[檔案](/guide/files/)。',
    Calls: '呼叫',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        '當 C++ 接受 `std::vector` 時，在 worker 模式下，一般陣列在每次呼叫時都會轉換。在其他情況下，只有函式和建構子才會轉換，所以傳給方法時請使用 `toVector(...)`。',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        '綁定了指標的模組還會匯出指標輔助函式（`cstring`、`allocBuffer`、`readBuffer` 等）；請參閱 [C++](/guide/cpp/#pointers)。每個標頭檔模組還會匯出 `AllSymbols`，也就是已啟動的模組本身；匯入它會綁定該標頭檔的所有函式。',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        '呼叫拋出的 C++ 例外會以 `Error` 的形式送達 JavaScript；請參閱[例外](/guide/cpp/#exceptions)。',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        '在 [worker 模式](/reference/js/init-native/#worker)下，模組是 worker 中那個模組的代理物件，每個已綁定的物件也是如此。即使 C++ 是同步的，每個呼叫也都會回傳 Promise，而 `toArray` 會像在頁面執行緒上那樣接受回傳的 vector。',
};
