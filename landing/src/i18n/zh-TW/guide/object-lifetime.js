// The guide's "Object lifetime" page (src/guide/pages/object-lifetime.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Object lifetime': '物件生命週期',
    'When the C++ and Rust objects JavaScript holds are freed, when to free one yourself, and what stays for C++ to free.':
        'JavaScript 持有的 C++ 和 Rust 物件何時被釋放、何時需要自己釋放，以及哪些內容要留給 C++ 釋放。',
    "An object crossbind hands to JavaScript is freed when the garbage collector reclaims its last handle, and `.delete()` frees it at once. Most objects need nothing more: call `.delete()` for the few that hold a lot of memory or a resource, and free what a library returns through a raw pointer with the library's own function.":
        'crossbind 交給 JavaScript 的物件會在垃圾回收器回收它的最後一個 handle（控制代碼）時被釋放，`.delete()` 則會立即釋放它。大多數物件不需要再做什麼：只需對少數占用大量記憶體或持有資源的物件呼叫 `.delete()`，並用函式庫自己的函式釋放函式庫透過原始指標回傳的內容。',
    'What the collector frees': '回收器釋放的內容',
    'Where the runtime has `FinalizationRegistry` (browsers, on the page thread and in a worker; Node.js, in wasm and Node-API builds; React Native 0.88 and later), the collector frees:':
        '在提供 `FinalizationRegistry` 的執行環境中（瀏覽器的頁面執行緒和 worker 中；Node.js 的 wasm 和 Node-API 建置中；React Native 0.88 及更新版本），回收器會釋放：',
    'an instance of a C++ class made with `new`, which C++ holds through a `std::shared_ptr`;':
        '用 `new` 建立的 C++ 類別實例，C++ 透過 `std::shared_ptr` 持有它；',
    'a value a function or a method returns, a struct, a class or a `std::vector`, which crosses as a copy;':
        '函式或方法回傳的值（結構、類別或 `std::vector`），它們以副本的形式傳遞；',
    'a vector `toVector` builds, and an instance of a Rust struct made with `new`;':
        '`toVector` 建立的 vector，以及用 `new` 建立的 Rust 結構實例；',
    "in worker mode, the worker's object behind each handle the main thread lets go of. A vector the worker returns arrives as a plain array, and its C++ copy is freed as it crosses.":
        '在 worker 模式下，主執行緒放開的每個 handle 背後的 worker 物件。worker 回傳的 vector 會以一般陣列的形式到達，它的 C++ 副本會在傳遞時被釋放。',
    "The collector runs when it chooses, and it weighs only a handle's small JavaScript object, not the C++ memory behind it. Call `.delete()` on an object that holds a lot of memory or a resource, and on objects made in a loop; the handle cannot be used after it. On React Native before 0.88, whose Hermes engine has no `FinalizationRegistry`, `.delete()` is the only way to free an object.":
        '回收器在它自己選擇的時機執行，而且只考慮 handle 那個很小的 JavaScript 物件，不考慮它背後的 C++ 記憶體。請對占用大量記憶體或持有資源的物件，以及在迴圈中建立的物件呼叫 `.delete()`；呼叫之後就不能再使用該 handle。在 0.88 之前的 React Native 上，其 Hermes 引擎沒有 `FinalizationRegistry`，`.delete()` 是釋放物件的唯一方式。',
    'What stays with C++': '留給 C++ 的內容',
    "An object a function returns through a raw pointer (`T *`): the instance points at it and frees nothing, and nor does a `NativePointer` handle for memory a library returns ([rule 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Free that memory with the library's own function. A handle does free what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).":
        '函式透過原始指標（`T *`）回傳的物件：實例指向它，但不釋放任何內容；函式庫回傳的記憶體所對應的 `NativePointer` handle 也是如此（[規則 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)）。請用函式庫自己的函式釋放這些記憶體。handle 確實會釋放 crossbind 為它配置的內容（`allocBuffer`、`allocPointer`、`allocString`、`cstring`）。',
    'An object C++ keeps: a C++ function that stores an object it gets from JavaScript takes it as a `std::shared_ptr`, or the object goes when JavaScript lets go of it.':
        'C++ 保留的物件：儲存從 JavaScript 取得之物件的 C++ 函式要以 `std::shared_ptr` 接收它，否則 JavaScript 放開該物件時它就會被釋放。',
    'The handle a mutable global arrives as ([rule 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): the module keeps it while it runs, so letting go of it frees nothing.':
        '可變全域變數所對應的 handle（[規則 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)）：模組在執行期間會一直保留它，因此放開它不會釋放任何內容。',
    'Pointers into an object': '指向物件內部的指標',
    "A pointer a method or a field hands out can point into the object it came from: a raw pointer or a reference to an object that cannot be copied, a member behind a `std::unique_ptr`, the object itself from a fluent call, or a `NativePointer` into its memory. The pointer's handle keeps that object alive, so the object goes once nothing reaches either handle, and `.delete()` on the object's own handle frees it only after the pointer's handle goes too:":
        '方法或欄位給出的指標可能指向它所來自的物件內部：指向不可複製物件的原始指標或參考、`std::unique_ptr` 背後的成員、鏈式呼叫回傳的物件本身，或指向其記憶體的 `NativePointer`。指標的 handle 會讓該物件保持存活，因此只有在兩個 handle 都不再被參照時，物件才會被釋放；對物件自己的 handle 呼叫 `.delete()`，也要等指標的 handle 被釋放後才會釋放物件：',
    'A pointer a free function or a static method returns keeps nothing alive: hold the object it points into for as long as you use the pointer.':
        '自由函式或靜態方法回傳的指標不會讓任何物件保持存活：在使用該指標期間，請一直持有它所指向的物件。',
    'Files, sockets and other resources': '檔案、socket 和其他資源',
    'A C++ class that wraps a file, a GPU buffer or a socket releases it in its destructor (RAII), so `.delete()` closes it at once:':
        '包裝檔案、GPU 緩衝區或 socket 的 C++ 類別會在解構子中釋放它（RAII），因此 `.delete()` 會立即關閉它：',
    'Reference cycles': '循環參考',
    "Handles follow JavaScript's rules. A handle of a C++ `shared_ptr` held by a closure that the same object keeps makes a cycle the collector does not break: capture no such handle in a long-lived closure, or break the cycle when you are done. The full rules of pointers and handles: [C++ types](/reference/bindings/cpp/).":
        'handle 遵循 JavaScript 的規則。如果 C++ `shared_ptr` 的 handle 被一個閉包持有，而這個閉包又被同一個物件保留，就會形成回收器無法打破的循環：不要在長期存在的閉包中擷取這樣的 handle，或在用完後打破循環。指標和 handle 的完整規則：[C++ 型別](/reference/bindings/cpp/)。',
};
