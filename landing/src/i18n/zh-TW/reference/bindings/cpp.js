// The reference's "C++ types" page (src/reference/pages/bindings/cpp.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++ types': 'C++ 型別',
    'The rules for C++ that crossbind binds, and the JSPI flag.': 'crossbind 所綁定之 C++ 的規則，以及 JSPI 選項。',
    'crossbind generates the bindings: there are no `EMSCRIPTEN_BINDINGS` macros to write. It binds a subset of C++; these are its rules.':
        '綁定由 crossbind 產生：不需要撰寫 `EMSCRIPTEN_BINDINGS` 巨集。它只綁定 C++ 的一個子集，規則如下。',
    '1. Pointers cross as handles, const char * as strings': '1. 指標以 handle 的形式傳遞，const char * 以字串的形式傳遞',
    'Raw pointers bind. What the generator cannot turn into an object crosses as a `NativePointer` handle: an opaque JS object that carries the address and owns whatever crossbind allocated for it.':
        '原始指標可以綁定。產生器無法轉換成物件的內容，會以 `NativePointer` handle（控制代碼）的形式傳遞：這是一個不透明的 JS 物件，它保存位址，並擁有 crossbind 為它配置的所有記憶體。',
    '`const char *` parameter: a `string`, a handle or `null`.': '`const char *` 參數：`string`、handle 或 `null`。',
    '`const char *` return, or callback argument without a following integer: a `string` or `null`.':
        '`const char *` 回傳值，或後面沒有緊接整數的回呼引數：`string` 或 `null`。',
    '`const char *` callback argument immediately followed by an integer: a handle or `null`; read it with `readBuffer(pointer, length)`.':
        '後面緊接整數的 `const char *` 回呼引數：handle 或 `null`；用 `readBuffer(pointer, length)` 讀取。',
    '`char *`, `unsigned char *`, `void *`, `T **`, and pointers to numbers, enums or types the bridge does not know: a handle.':
        '`char *`、`unsigned char *`、`void *`、`T **`，以及指向數字、列舉或橋接層不認得之型別的指標：handle。',
    '`T *` returning a class the bridge knows: an instance.': '回傳橋接層認得之類別的 `T *`：實例。',
    '`T *` parameter of a struct the imported header defines, `extern "C"` or not: an instance.':
        '所匯入的標頭檔中定義之結構的 `T *` 參數（無論是否為 `extern "C"`）：實例。',
    '`T *` parameter of a struct the bridge only sees declared (`sqlite3`, `PJ`): a handle.':
        '橋接層只看到宣告的結構（`sqlite3`、`PJ`）的 `T *` 參數：handle。',
    '`T *` field of a struct: reads as an instance when `T` is a struct the same header binds, otherwise as a handle; takes either, or `null`.':
        '結構的 `T *` 欄位：當 `T` 是同一個標頭檔綁定的結構時讀取為實例，否則讀取為 handle；寫入時兩者皆可，也可以是 `null`。',
    '`int &`, `double &`, `std::string &` out-parameters: a handle from `allocPointer` or `allocString`, read back afterwards.':
        '`int &`、`double &`、`std::string &` 輸出參數：來自 `allocPointer` 或 `allocString` 的 handle，呼叫後再讀回。',
    'Function pointer parameter or field: a JavaScript function, a handle another binding returned, or `null`; a field reads as a handle.':
        '函式指標參數或欄位：JavaScript 函式、其他綁定回傳的 handle，或 `null`；欄位讀取為 handle。',
    'Any other pointer argument inside a callback: always a handle.': '回呼中的其他任何指標引數：一律為 handle。',
    'Every module that binds a pointer also exports these helpers:': '每個綁定了指標的模組還會匯出下列輔助函式：',
    '`cstring(text)` and `readCString(handle)`;': '`cstring(text)` 和 `readCString(handle)`；',
    '`allocBuffer(bytes)` and `allocPointer(count)`, both zero-filled;':
        '`allocBuffer(bytes)` 和 `allocPointer(count)`，兩者都以零填滿；',
    '`allocString(text)` and `readString(handle)`;': '`allocString(text)` 和 `readString(handle)`；',
    '`readNumberAt(handle, index, kind)` and `writeNumberAt(handle, index, kind, value)`, with kinds `int8` … `uint64`, `float32` and `float64`;':
        '`readNumberAt(handle, index, kind)` 和 `writeNumberAt(handle, index, kind, value)`，kind 可以是 `int8` … `uint64`、`float32` 和 `float64`；',
    '`readPointerAt` and `writePointerAt`;': '`readPointerAt` 和 `writePointerAt`；',
    '`readBytes(handle, length)` and `writeBytes(handle, u16string)`, one byte per character;':
        '`readBytes(handle, length)` 和 `writeBytes(handle, u16string)`，每個字元一個位元組；',
    '`readBuffer(handle, length)`, which returns a `Uint8Array` copy, and `writeBuffer(handle, bytes)`, which copies any `ArrayBuffer` or view of one (a `Uint8Array`, a Node `Buffer`);':
        '`readBuffer(handle, length)`，回傳 `Uint8Array` 副本；`writeBuffer(handle, bytes)`，複製任何 `ArrayBuffer` 或它的檢視（`Uint8Array`、Node 的 `Buffer`）；',
    '`releaseCallback(fn)`, which frees a callback slot.': '`releaseCallback(fn)`，釋放一個回呼槽。',
    'Only the const form converts: C APIs copy a `const char *` input, while a `char *` result is memory the library handed over, so it stays a handle you read and free explicitly. On worker-backed browser builds handles and instances are proxies, `instanceof NativePointer` holds only on direct runtimes, and JS functions cannot cross into a worker.':
        '只有 const 形式會被轉換：C API 會複製 `const char *` 輸入，而 `char *` 結果是函式庫交出的記憶體，因此它仍然是 handle，需要你明確讀取和釋放。在使用 worker 的瀏覽器建置中，handle 和實例都是代理物件，`instanceof NativePointer` 只在直接模式的執行環境中成立，JS 函式也無法傳入 worker。',
    'A string passed for a `const char *` is a copy that lives for the call. When C keeps the pointer afterwards (`sqlite3_bind_text` with `SQLITE_STATIC`), pass a `cstring` handle and keep it until C is done with it, or let C take its own copy (`SQLITE_TRANSIENT`).':
        '為 `const char *` 傳入的字串是一份副本，只在呼叫期間有效。如果 C 在呼叫之後仍保留該指標（例如使用 `SQLITE_STATIC` 的 `sqlite3_bind_text`），請傳入 `cstring` handle 並保留它，直到 C 不再使用；或讓 C 自己複製一份（`SQLITE_TRANSIENT`）。',
    "A callback's `const char *` followed by an integer may describe bytes with embedded NULs or no terminator. It stays a handle, so Expat's character-data handler can read exactly `readBuffer(text, length)`. If that integer is a status rather than a length and the library guarantees a terminated string, use `readCString(text)`. Read the data while the callback runs; the handle does not keep the library's buffer alive.":
        '回呼中後面接著整數的 `const char *` 可能表示含有內嵌 NUL 或沒有結尾字元的位元組。它會保持為 handle，因此 Expat 的字元資料處理器可以準確讀取 `readBuffer(text, length)`。如果該整數是狀態而不是長度，而且函式庫保證字串有結尾字元，請使用 `readCString(text)`。請在回呼執行期間讀取資料；handle 不會讓函式庫的緩衝區保持有效。',
    'Integer and enum parameters take numbers. An enum parameter also takes a member (`await Mode.Fast`), an integer parameter takes an enum member as its value, and a `char` parameter takes a one-character string as its code; anything else throws a `TypeError` instead of crossing as 0. A 64-bit integer (`int64_t`, `long long`, and on React Native also `long` and `size_t`) crosses as a BigInt and takes a BigInt or a safe-integer Number; on wasm32 `long` and `size_t` are 32-bit Numbers.':
        '整數和列舉參數接受數字。列舉參數也接受列舉成員（`await Mode.Fast`），整數參數接受列舉成員並取其值，`char` 參數接受單一字元的字串並取其字元碼；其他任何值都會拋出 `TypeError`，而不是以 0 傳遞。64 位元整數（`int64_t`、`long long`，在 React Native 上還有 `long` 和 `size_t`）以 BigInt 傳遞，接受 BigInt 或安全整數範圍內的 Number；在 wasm32 上，`long` 和 `size_t` 是 32 位元的 Number。',
    '2. C++11 minimum, C++17 recommended': '2. 最低 C++11，建議 C++17',
    'Build defaults assume modern C++. Use:': '建置的預設值以現代 C++ 為前提。請使用：',
    '`std::vector` of `char`, `unsigned char`, `short`, `int`, `int64_t`, `float`, `double` or `std::string`, and of `std::shared_ptr<T>` for a class the header binds':
        '元素為 `char`、`unsigned char`、`short`、`int`、`int64_t`、`float`、`double` 或 `std::string` 的 `std::vector`，以及元素為標頭檔所綁定之類別的 `std::shared_ptr<T>` 的 vector',
    '`std::map` from `int` or `std::string` to `int` or `std::string`':
        '從 `int` 或 `std::string` 對應到 `int` 或 `std::string` 的 `std::map`',
    '`std::shared_ptr<T>` for heap-allocated objects you return to JS': '`std::shared_ptr<T>`，用於回傳給 JS 的堆積配置物件',
    '`std::optional<T>` (C++17) of a type the vector line names': '`std::optional<T>`（C++17），T 為 vector 那一行列出的型別',
    'Range-based for, `auto`, lambdas, `nullptr`': '範圍式 for、`auto`、lambda、`nullptr`',
    "A vector parameter takes a vector instance, which `Module.toVector` builds. A wasm build also takes a plain array: for every vector parameter in worker mode, and for a module function's or constructor's in direct mode. A `std::vector` returned by value is a vector on direct runtimes (wasm and JSI), freed like any value JavaScript owns ([Object lifetime](/guide/object-lifetime/)), and a plain array on worker runtimes; `Module.toArray` takes both.":
        'vector 參數接受 vector 實例，可以用 `Module.toVector` 建立。wasm 建置也接受一般陣列：在 worker 模式下適用於每個 vector 參數，在直接模式下適用於模組函式或建構子的 vector 參數。以傳值方式回傳的 `std::vector` 在直接模式的執行環境（wasm 和 JSI）中是 vector，會像 JavaScript 擁有的任何值一樣被釋放（[物件生命週期](/guide/object-lifetime/)），在 worker 執行環境中則是一般陣列；`Module.toArray` 兩者都接受。',
    "An empty `std::optional` arrives as `null` on every runtime, as a null pointer does. An optional parameter takes `null` or `undefined` for an empty one, and a function's or method's last one can be left out; a constructor's cannot.":
        '空的 `std::optional` 在每個執行環境中都以 `null` 到達，與空指標相同。optional 參數接受 `null` 或 `undefined` 表示空值，函式或方法的最後一個 optional 參數可以省略，建構子的則不行。',
    'A function whose signature names another type still binds, and throws when it is called: `Cannot call minMax due to unbound types`. That goes for `std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` and `std::variant`, and for a vector, map or optional the list above leaves out, such as a vector of `bool`, of vectors, or of a class by value. Return a struct or a listed container, or register the type by hand ([Register a type by hand](/guide/custom-bindings/#register)).':
        '簽章中使用了其他型別的函式仍會被綁定，但呼叫時會拋出：`Cannot call minMax due to unbound types`。這適用於 `std::pair`、`std::tuple`、`std::array`、`std::set`、`std::unordered_map` 和 `std::variant`，以及上面清單未包含的 vector、map 或 optional，例如 `bool` 的 vector、vector 的 vector，或以傳值方式存放類別的 vector。請回傳結構或清單中的容器，或手動註冊該型別（[手動註冊型別](/guide/custom-bindings/#register)）。',
    'Avoid:': '避免：',
    "A `std::unique_ptr` parameter, by value, as an rvalue or through a const reference, an alias such as GEOS's `Geometry::Ptr` included. The call would destroy the object the JavaScript handle still holds, so the function, method or constructor is left out, and the build prints a line for it: `crossbind: native.h:21: takeTool takes a std::unique_ptr, so embind cannot bind it; skipped.` Take a reference, or a `std::shared_ptr` when C++ keeps the object. Returning a `std::unique_ptr` is fine: JavaScript gets the instance and owns it.":
        '以傳值、右值或 const 參考方式接受的 `std::unique_ptr` 參數，包括 GEOS 的 `Geometry::Ptr` 等別名。這樣的呼叫會銷毀 JavaScript handle 仍持有的物件，因此該函式、方法或建構子會被略過，建置時會為它印出一行訊息：`crossbind: native.h:21: takeTool takes a std::unique_ptr, so embind cannot bind it; skipped.` 請改為接受參考；如果 C++ 要保留該物件，則接受 `std::shared_ptr`。回傳 `std::unique_ptr` 沒有問題：JavaScript 會取得並擁有該實例。',
    'C-style strings (`char*`) and C-style arrays (`int[]`) in public API':
        '公開 API 中的 C 風格字串（`char*`）和 C 風格陣列（`int[]`）',
    'Custom allocators, placement new, manual `malloc`/`free` exposed to JS':
        '暴露給 JS 的自訂配置器、placement new、手動 `malloc`/`free`',
    '3. Class members must be public to bind': '3. 類別成員必須是 public 才能綁定',
    'Private members simply do not appear in JavaScript.': 'private 成員根本不會出現在 JavaScript 中。',
    "Public value fields (numbers, `bool`, `std::string`) bind on every runtime as properties, so `m.rows` reads and writes from JavaScript on Node.js, in the browser (in worker mode through the proxy: `await b.rows`) and on React Native. Fields of vector, `shared_ptr` or class type need accessor methods. The same goes for C structs, `typedef struct { ... } Name;` and `typedef struct tag { ... } alias;` included: fields of arithmetic types, directly or through a typedef such as `uInt` or `size_t`, are properties, read as the build's preprocessor sees them. An enum field reads and writes its underlying integer and also takes a member of the enum. A pointer field, `T *` or a pointer typedef such as `voidpf`, reads as an instance when it points to a struct the same header binds (`cinfo.comp_info`, `marker.next`) and as a handle otherwise (a pointer typedef declared in another header reads as a handle), read-only for a pointer to const. The instance owns nothing: deleting it leaves the library's memory alone. The field takes a handle, `null` or such an instance, so `stream.next_in = input` points zlib at an `allocBuffer` block; C keeps only the address, so keep that handle while the library uses it. On worker runtimes a field write reaches the worker ahead of the calls made after it. A function-pointer field, directly declared or through a typedef, reads as a handle and takes a C function handle, a JavaScript function on direct runtimes, or `null`. Clear a retained JavaScript callback from the field before calling `releaseCallback(fn)`. Arrays and struct fields are not bound.":
        'public 值欄位（數字、`bool`、`std::string`）在每個執行環境中都會綁定為屬性，因此在 Node.js、瀏覽器（worker 模式下透過代理物件：`await b.rows`）和 React Native 上，都可以從 JavaScript 讀寫 `m.rows`。vector、`shared_ptr` 或類別型別的欄位需要存取子方法。C 結構也是如此，包括 `typedef struct { ... } Name;` 和 `typedef struct tag { ... } alias;`：算術型別的欄位（直接宣告或透過 `uInt`、`size_t` 等 typedef）是屬性，依照建置的前置處理器所看到的樣子讀取。列舉欄位讀寫其底層整數，也接受該列舉的成員。指標欄位（`T *` 或 `voidpf` 等指標 typedef）在指向同一個標頭檔綁定的結構時讀取為實例（`cinfo.comp_info`、`marker.next`），否則讀取為 handle（在其他標頭檔中宣告的指標 typedef 讀取為 handle）；指向 const 的指標是唯讀的。該實例不擁有任何內容：刪除它不會影響函式庫的記憶體。欄位接受 handle、`null` 或這樣的實例，因此 `stream.next_in = input` 會讓 zlib 指向一個 `allocBuffer` 記憶體區塊；C 只保留位址，因此在函式庫使用期間要保留該 handle。在 worker 執行環境中，欄位寫入會先於其後發出的呼叫到達 worker。函式指標欄位（直接宣告或透過 typedef）讀取為 handle，接受 C 函式 handle、直接模式執行環境中的 JavaScript 函式，或 `null`。在呼叫 `releaseCallback(fn)` 之前，請先從欄位中清除被保留的 JavaScript 回呼。陣列和結構型別的欄位不會被綁定。',
    '4. A class binds with its first base': '4. 類別只連同第一個基底類別一起綁定',
    'Single-base inheritance binds, `virtual` methods and a `virtual` base included.':
        '單一繼承可以綁定，包括 `virtual` 方法和 `virtual` 基底類別。',
    'Of several bases only the first is bound. The class still binds and the build says nothing, but the members of its other bases are missing in JavaScript (`both.size is not a function`), `instanceof` holds for the first base only, and passing the object where another base is expected throws. A diamond binds the same way, along its first base. For a member of another base, give the class a method of its own that calls it, or use composition.':
        '有多個基底類別時，只會綁定第一個。類別仍然會被綁定，建置也不會給出任何提示，但其他基底類別的成員在 JavaScript 中不存在（`both.size is not a function`），`instanceof` 只對第一個基底類別成立，在需要其他基底類別的地方傳入該物件會拋出例外。菱形繼承也以同樣的方式沿著第一個基底類別綁定。對於其他基底類別的成員，請在類別中加入一個自己的方法來呼叫它，或改用組合。',
    '5. Templates bind through a plain class or function': '5. 樣板透過一般的類別或函式綁定',
    'A class or function template does not bind, and naming an instantiation does not change that: an explicit instantiation (`template class Buffer<int>;`) and an alias (`using IntBuffer = Buffer<int>;`) bind nothing, and a class derived from `Buffer<int>` binds with its own members only. The build says nothing. A function that takes or returns a `Buffer<int>` binds, and throws when it is called: `Cannot call makeBuffer due to unbound types`.':
        '類別樣板或函式樣板不會被綁定，指明某個具現化也不會改變這一點：明確具現化（`template class Buffer<int>;`）和別名（`using IntBuffer = Buffer<int>;`）都不會綁定任何內容，衍生自 `Buffer<int>` 的類別只綁定它自己的成員。建置不會給出任何提示。接受或回傳 `Buffer<int>` 的函式會被綁定，但呼叫時會拋出：`Cannot call makeBuffer due to unbound types`。',
    'Put a plain class or function over the instantiation:': '在具現化之上包一層一般的類別或函式：',
    'To bind `Buffer<int>` itself under a name, register it by hand: [Register a type by hand](/guide/custom-bindings/#register).':
        '要以某個名稱綁定 `Buffer<int>` 本身，請手動註冊它：[手動註冊型別](/guide/custom-bindings/#register)。',
    '6. The garbage collector frees what JS owns; .delete() frees it now': '6. 垃圾回收器會釋放 JS 擁有的內容；.delete() 會立即釋放',
    "An instance made with `new`, a value a call returns and a vector `toVector` builds are freed when the garbage collector reclaims their handle, on every runtime with `FinalizationRegistry`; `.delete()` frees one at once, and is the only way on React Native before 0.88, whose Hermes has none. A handle releases what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`) when it goes away. An object reached through a raw pointer, and memory a library returns through one, stay the library's: free it through the library's own function. A pointer a method or a field hands out keeps the object it came from alive while its handle lives. See [Object lifetime](/guide/object-lifetime/).":
        '用 `new` 建立的實例、呼叫回傳的值，以及 `toVector` 建立的 vector，會在垃圾回收器回收其 handle 時被釋放，這適用於所有提供 `FinalizationRegistry` 的執行環境；`.delete()` 會立即釋放，在 0.88 之前的 React Native 上（其 Hermes 沒有它）這是唯一的方式。handle 消失時，會釋放 crossbind 為它配置的記憶體（`allocBuffer`、`allocPointer`、`allocString`、`cstring`）。透過原始指標存取的物件，以及函式庫透過原始指標回傳的記憶體，仍歸函式庫所有：請透過函式庫自己的函式釋放。方法或欄位交出的指標，會在其 handle 存在期間讓它所來自的物件保持存活。請參閱[物件生命週期](/guide/object-lifetime/)。',
    '7. Exceptions: thrown C++ exceptions become JS exceptions': '7. 例外：拋出的 C++ 例外會成為 JS 例外',
    '`throw std::runtime_error("...")` in C++ arrives as a thrown JavaScript `Error` with the message. Report failures this way rather than with out-parameters or status codes.':
        'C++ 中的 `throw std::runtime_error("...")` 會以帶有該訊息的 JavaScript `Error` 拋出。請用這種方式回報失敗，而不是使用輸出參數或狀態碼。',
    'In JS:': '在 JS 中：',
    'The exception arrives as a JavaScript `Error` with its text on every runtime. On wasm, `.message` is `"<type>: <what()>"` (e.g. `std::invalid_argument: sqrt of negative`), with the parts also in `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon, `.message` is the plain `what()` text.':
        '在每個執行環境中，例外都會以帶有其文字的 JavaScript `Error` 到達。在 wasm 上，`.message` 為 `"<type>: <what()>"`（例如 `std::invalid_argument: sqrt of negative`），兩個部分也可以分別透過 `e.cppType` 和 `e.cppMessage` 取得。在 React Native（JSI）和 Node-API 附加元件中，`.message` 就是 `what()` 的純文字。',
    '8. Constants bind when the app imports them': '8. 常數在應用程式匯入時綁定',
    'A `#define` whose value is a number, a character, a string or a boolean, and a `const` or `constexpr` global of those types, bind as module constants. Only the names the app imports from the header bind, so a header with thousands of macros costs nothing until one is used:':
        '值為數字、字元、字串或布林值的 `#define`，以及這些型別的 `const` 或 `constexpr` 全域變數，都會綁定為模組常數。只有應用程式從標頭檔匯入的名稱才會被綁定，因此一個有成千上萬個巨集的標頭檔，在用到其中某個巨集之前都沒有任何成本：',
    "Numbers of every width arrive as Numbers, exact up to 2^53; a `char` arrives as its code (`'A'` is 65), a string as a string, `true` and `false` as booleans.":
        "各種寬度的數字都以 Number 到達，在 2^53 以內是精確的；`char` 以其字元碼到達（`'A'` 為 65），字串以字串到達，`true` 和 `false` 以布林值到達。",
    'In a worker, the browser default, a constant arrives like every name of the module: read it with `await` (`const ok = await Z_OK`). Unread, it is a proxy, so `code === Z_OK` is false and `A | B` is 0.':
        '在 worker 中（瀏覽器的預設方式），常數和模組的其他名稱一樣到達：用 `await` 讀取它（`const ok = await Z_OK`）。未讀取時它是一個代理物件，因此 `code === Z_OK` 為 false，`A | B` 為 0。',
    "A macro the header takes from another header imports through it, as in C: zlib's `MAX_WBITS` comes from `zconf.h`.":
        '標頭檔從另一個標頭檔取得的巨集，可以透過該標頭檔匯入，與 C 中相同：zlib 的 `MAX_WBITS` 來自 `zconf.h`。',
    "A value with a cast, as in Expat's `#define XML_TRUE ((XML_Bool)1)` or curl's `(((unsigned long)1) << 4)`, binds when the app imports it by name and every cast is to a number type: a built-in one, a standard typedef such as `size_t`, or a typedef of one that the header declares. SWIG itself drops such a `#define`, so `import * as` does not bind it.":
        '帶有轉型的值，例如 Expat 的 `#define XML_TRUE ((XML_Bool)1)` 或 curl 的 `(((unsigned long)1) << 4)`，在應用程式依名稱匯入它、而且每個轉型的目標都是數字型別時會被綁定：內建型別、`size_t` 等標準 typedef，或標頭檔宣告的這類型別的 typedef。SWIG 本身會捨棄這樣的 `#define`，因此 `import * as` 不會綁定它。',
    "Each platform's compiler reads the macro itself, so a value inside `#if` follows the target.":
        '每個平台的編譯器都會自己讀取巨集，因此 `#if` 中的值會隨目標平台而變。',
    "`import * as zlib from '@crossbind/extension-zlib/zlib.h'` binds every constant SWIG sees in the header, as do `import()`, `import 'x.h'` and `require`, which hand the app the whole module too.":
        "`import * as zlib from '@crossbind/extension-zlib/zlib.h'` 會綁定 SWIG 在標頭檔中看到的每個常數，`import()`、`import 'x.h'` 和 `require` 也是如此，它們同樣會把整個模組交給應用程式。",
    'Macros whose value is a pointer and arrays other than a single string stay unbound: Vite and Rollup reject the import as a missing export, and elsewhere the name is `undefined`. Function-like macros and globals that are not `const` bind as rule 10 describes.':
        '值為指標的巨集，以及單一字串以外的陣列，都不會被綁定：Vite 和 Rollup 會把這樣的匯入當作缺少的匯出而拒絕，在其他地方該名稱為 `undefined`。類函式巨集和非 `const` 的全域變數依規則 10 所述的方式綁定。',
    '`crossbind build` output for a plain browser page or an edge runtime binds no constant: those apps import no header. A Node.js app imports headers through the hooks the build writes, so its constants bind as in a bundler app ([Node.js](/guide/node/#import)).':
        '為一般瀏覽器頁面或邊緣執行環境產生的 `crossbind build` 輸出不綁定任何常數：這些應用程式不匯入標頭檔。Node.js 應用程式透過建置寫出的 hook 匯入標頭檔，因此它的常數和使用打包工具（bundler）的應用程式一樣被綁定（[Node.js](/guide/node/#import)）。',
    'A constant first imported while a dev server runs binds the way rule 9 describes for a function.':
        '在開發伺服器執行期間首次匯入的常數，依規則 9 中對函式所述的方式綁定。',
    "9. A dependency's functions and classes bind when the app imports them": '9. 依賴的函式和類別在應用程式匯入時綁定',
    "A header of a dependency (one of crossbind's libraries or a `conan:` package) binds the free functions the app imports from it and the classes those names reach, along with all its enums and the constants rule 8 binds. A class is reached when the app imports it by name, when a function bound for the app takes or returns it, or when a class already reached uses it: as a base, or in the signature of a public member, in this header or another. A function or class no import reaches is left out, and so is the library code only it reaches:":
        '依賴（crossbind 的函式庫或 `conan:` 套件）的標頭檔會綁定應用程式從中匯入的自由函式，以及這些名稱所觸及的類別，連同它的所有列舉和規則 8 所綁定的常數。當應用程式依名稱匯入某個類別、為應用程式綁定的函式接受或回傳它，或者一個已被觸及的類別使用它（作為基底類別，或出現在 public 成員的簽章中，無論在這個標頭檔還是其他標頭檔中）時，這個類別就被觸及。任何匯入都沒有觸及的函式或類別會被略過，只有它們才用到的函式庫程式碼也會被略過：',
    "The project's own headers bind every function and class, as do the headers a package binds whole (cpp's `bindings.headers`).":
        '專案自己的標頭檔會綁定每個函式和類別，套件整體綁定的標頭檔（cpp 的 `bindings.headers`）也是如此。',
    "`import * as`, `export *`, `import()`, `import 'x.h'`, `require` and an import of `AllSymbols` hand the app the whole module, so the header binds every function and class. So does a header whose only imports take `initNative` alone. Its constants still follow rule 8.":
        "`import * as`、`export *`、`import()`、`import 'x.h'`、`require` 以及對 `AllSymbols` 的匯入，都會把整個模組交給應用程式，因此標頭檔會綁定每個函式和類別。如果一個標頭檔的匯入都只取 `initNative`，也是如此。它的常數仍然遵循規則 8。",
    'A function or class the app reaches only through the module object (`const m = await initNative(); m.GDALVersionInfo()`) needs a named import too. Without one the call fails with `crossbind: GDALVersionInfo is not bound in the native module` in a worker, and with `m.GDALVersionInfo is not a function` on the page thread.':
        '應用程式只透過模組物件存取的函式或類別（`const m = await initNative(); m.GDALVersionInfo()`）也需要具名匯入。沒有具名匯入時，在 worker 中呼叫會失敗並回報 `crossbind: GDALVersionInfo is not bound in the native module`，在頁面執行緒上則回報 `m.GDALVersionInfo is not a function`。',
    "A header bound only for the types another one uses (`cpl_error.h` for the `CPLErr` of `gdal.h`) registers the classes the app's imports reach in it and all its enums, but none of its functions. Importing a function of GDAL's C++ header `ogrsf_frmts.h` (`RegisterOGRGeoJSON`) binds that function alone, none of the header's classes.":
        '僅因另一個標頭檔用到其型別而綁定的標頭檔（例如為了 `gdal.h` 的 `CPLErr` 而綁定的 `cpl_error.h`），會註冊應用程式的匯入在其中觸及的類別及其所有列舉，但不註冊任何函式。從 GDAL 的 C++ 標頭檔 `ogrsf_frmts.h` 匯入一個函式（`RegisterOGRGeoJSON`），只會綁定該函式，不會綁定該標頭檔中的任何類別。',
    "An object whose own class no import reaches comes to JavaScript as the reached class it derives from, with that class's members; importing its own class by name gives it its own.":
        '如果物件自己的類別沒有被任何匯入觸及，它會以它所衍生自的、已被觸及的類別的身分到達 JavaScript，只帶有該類別的成員；依名稱匯入它自己的類別，它就會帶有自己的成員。',
    "A function declared through a function typedef (OpenSSL's `OSSL_provider_init_fn OSSL_provider_init;`) binds only when imported too, like any free function.":
        '透過函式 typedef 宣告的函式（OpenSSL 的 `OSSL_provider_init_fn OSSL_provider_init;`）也和任何自由函式一樣，只有被匯入時才會綁定。',
    "A Vite or webpack/Rspack dev server binds a newly imported function when the file is saved, and Rollup's watch mode on its next rebuild. Metro binds it when the file is saved too, but the running app gets it only from its next native build (React Native) or a page reload (Expo web), with Metro left running; until then a call fails with `crossbind: compressBound is not bound in the native module`.":
        'Vite 或 webpack/Rspack 的開發伺服器會在檔案儲存時綁定新匯入的函式，Rollup 的監看模式則在下一次重新建置時綁定。Metro 也會在檔案儲存時綁定，但正在執行的應用程式只有在下一次原生建置（React Native）或頁面重新載入（Expo web）之後才能取得它，期間 Metro 保持執行；在此之前，呼叫會失敗並回報 `crossbind: compressBound is not bound in the native module`。',
    "A Node.js app binds it on its next `crossbind build`, which `node --import crossbind/node/dev` runs before the app starts once its imports changed; until then Node stops at the import with `does not provide an export named 'compressBound'`.":
        "Node.js 應用程式會在下一次 `crossbind build` 時綁定它，匯入有變更後，`node --import crossbind/node/dev` 會在應用程式啟動之前執行這次建置；在此之前，Node 會在匯入處停止並回報 `does not provide an export named 'compressBound'`。",
    "The scan reads JavaScript, TypeScript, Vue, Svelte, HTML scripts, Astro and MDX sources, including nested source folders named `build`, `ios` or `android`. It also follows imports and re-exports through the app's declared dependencies, including their import and browser entry points; it does not scan unrelated installed packages. Root build outputs stay excluded.":
        '掃描會讀取 JavaScript、TypeScript、Vue、Svelte、HTML 指令碼、Astro 和 MDX 原始碼，包括名為 `build`、`ios` 或 `android` 的巢狀原始碼資料夾。它也會透過應用程式宣告的依賴（包括其 import 和 browser 進入點）追蹤匯入和重新匯出；它不會掃描無關的已安裝套件。根目錄下的建置輸出仍然排除在外。',
    'The build warns when a header has no name requested by those sources. An import constructed dynamically from variables cannot be discovered by the scan; import its required functions explicitly or bind the header whole.':
        '如果這些原始碼沒有從某個標頭檔要求任何名稱，建置會發出警告。掃描無法找出由變數動態組成的匯入；請明確匯入所需的函式，或整體綁定該標頭檔。',
    '10. Macros, variadic functions and mutable globals bind when the app imports them by name':
        '10. 巨集、可變參數函式和可變的全域變數在應用程式依名稱匯入時綁定',
    'SWIG binds none of these; crossbind binds the ones the app names in an `import { … }` from the header, also when another import takes the header whole. `import * as` reaches none of them.':
        'SWIG 不綁定其中任何一種；crossbind 會綁定應用程式在從標頭檔匯入的 `import { … }` 中寫出名稱的那些，即使另一個匯入整體取得了該標頭檔也一樣。`import * as` 取得不到其中任何一個。',
    "A function-like macro that calls one function the header binds, passing each of its parameters whole (in parentheses or through a cast too), binds as a function taking that function's parameter types at those places: `deflateInit2(strm, level, method, windowBits, memLevel, strategy)` takes what `deflateInit2_` takes for them, and `deflateInit2_` binds too. A macro whose body is any other expression, or that calls a builtin, a type, another function-like macro or an overloaded function, stays unbound, and the build prints a line for it.":
        '呼叫標頭檔所綁定的某一個函式、並把自己的每個參數原樣傳入（也可以加上括號或經過轉型）的類函式巨集，會綁定為一個函式，在這些位置上接受該函式的參數型別：`deflateInit2(strm, level, method, windowBits, memLevel, strategy)` 在這些位置上接受 `deflateInit2_` 所接受的型別，`deflateInit2_` 本身也會被綁定。巨集主體是其他任何運算式，或呼叫了內建函式、型別、另一個類函式巨集或多載函式的巨集，不會被綁定，建置時會為它印出一行訊息。',
    "A macro naming a function the header binds (`#define iconv_open libiconv_open`) binds that function under the macro's name.":
        '指向標頭檔所綁定之某個函式的巨集（`#define iconv_open libiconv_open`）會以巨集的名稱綁定該函式。',
    'A variadic function takes its fixed parameters as declared and each extra argument by its JavaScript type, up to six of them. A function taking a `va_list` stays unbound.':
        '可變參數函式依宣告接受固定參數，並依 JavaScript 型別接受每個額外引數，最多六個。接受 `va_list` 的函式不會被綁定。',
    'Extra argument': '額外引數',
    'Passed as': '傳遞方式',
    'an integer Number, a boolean or an enum member': '整數 Number、布林值或列舉成員',
    'a fractional Number, or `vaDouble(x)`': '小數 Number，或 `vaDouble(x)`',
    'a BigInt': 'BigInt',
    'a string': '字串',
    '`const char *` to a copy that lives for the call': '指向只在呼叫期間有效之副本的 `const char *`',
    'a handle, or `null`': 'handle，或 `null`',
    'its pointer, or `NULL`': '它的指標，或 `NULL`',
    '`vaDouble`, which the module exports beside the function, marks a double whose value is a whole number: `TIFFSetField(tif, TIFFTAG_XRESOLUTION, vaDouble(72))`. A `float` is read as a `double`, as C promotes it. A `long` is 32 bits on wasm32 and Windows, so a larger integer takes a BigInt, which passes its 64 bits whether the function reads them signed or not. Each variadic function adds about 25 KB to a wasm module.':
        '`vaDouble` 由模組在該函式旁匯出，用來標記值為整數的 double：`TIFFSetField(tif, TIFFTAG_XRESOLUTION, vaDouble(72))`。`float` 會被當作 `double` 讀取，因為 C 會提升它。`long` 在 wasm32 和 Windows 上是 32 位元，因此更大的整數要用 BigInt，無論函式以有號還是無號方式讀取，BigInt 都會傳遞完整的 64 位元。每個可變參數函式會讓 wasm 模組增加約 25 KB。',
    'A global that is not `const` arrives as a handle to its storage: read and write it with `readNumberAt` and `writeNumberAt`, or `readPointerAt` and `writePointerAt` for a pointer, and keep a handle written into it alive while C uses it.':
        '非 `const` 的全域變數會以指向其儲存空間的 handle 到達：用 `readNumberAt` 和 `writeNumberAt` 讀寫它，如果是指標則用 `readPointerAt` 和 `writePointerAt`；寫入其中的 handle 在 C 使用期間要保持存活。',
    "The parameters and results of these bindings are numbers, enums, booleans, strings (`const char *`) and pointers; a function taking or returning another type throws when called. An integer out of its parameter's range, a BigInt included, throws instead of wrapping. A string argument is a copy that lives for the call, as in rule 1, so a pointer the function returns into it is not valid afterwards.":
        '這些綁定的參數和結果是數字、列舉、布林值、字串（`const char *`）和指標；接受或回傳其他型別的函式在呼叫時會拋出例外。超出參數範圍的整數（包括 BigInt）會拋出例外，而不是溢位迴繞。字串引數是只在呼叫期間有效的副本，與規則 1 相同，因此函式回傳的、指向它內部的指標在呼叫之後就不再有效。',
    '11. Overloads are told apart by their number of arguments': '11. 多載依引數個數區分',
    'A call reaches the overload that takes as many arguments as it passes, whatever their types. Of the overloads with the same number of parameters the first one declared binds, and the build prints a line for each of the others:':
        '無論引數的型別為何，呼叫都會對應到參數個數與傳入引數個數相同的那個多載。在參數個數相同的多載中，只會綁定先宣告的那個，建置時會為其他每一個印出一行訊息：',
    'That goes for functions, methods, static methods and constructors. A call meant for an overload that was left out reaches the bound one and fails on its argument with a `TypeError`: `describe(\'seven\')` throws `int takes a number, got "seven"` in a release wasm build, and `Cannot convert "seven" to int` in a debug one and in a Node-API addon. Give that overload another name, in the header or in a wrapper.':
        '這適用於函式、方法、靜態方法和建構子。原本要呼叫被略過之多載的呼叫，會到達已綁定的那個，並因引數而以 `TypeError` 失敗：`describe(\'seven\')` 在發行版本的 wasm 建置中會拋出 `int takes a number, got "seven"`，在除錯版本的建置和 Node-API 附加元件中則拋出 `Cannot convert "seven" to int`。請在標頭檔中或在包裝層中為那個多載換個名稱。',
    'Advanced: JSPI flag (experimental)': '進階：JSPI 選項（實驗性）',
    'The Emscripten `-sJSPI` flag enables JavaScript Promise Integration, which lets C++ code call into JS-promising code synchronously (the C++ stack suspends on `await`). The living demos are `e2e/backend-nodejs` and `e2e/backend-nodejs-multithread` (Node), where `CurlProbe.run_JSPI` runs curl transfers against a local server.':
        'Emscripten 的 `-sJSPI` 選項會啟用 JavaScript Promise Integration，讓 C++ 程式碼可以同步呼叫回傳 Promise 的 JS 程式碼（C++ 堆疊會在 `await` 處暫停）。實際可執行的示範是 `e2e/backend-nodejs` 和 `e2e/backend-nodejs-multithread`（Node），其中 `CurlProbe.run_JSPI` 會對本機伺服器執行 curl 傳輸。',
    "You'd opt in via `targetSpecs[].specs.binary.emccFlags` in `crossbind.config.js`:":
        '你可以透過 `crossbind.config.js` 中的 `targetSpecs[].specs.binary.emccFlags` 選擇啟用：',
    'Naming rule: _JSPI suffix': '命名規則：_JSPI 後綴',
    'Once `-sJSPI` is enabled, **any C++ method or function that should be JSPI-wrapped must end with `_JSPI`**. The crossbind auto-binder detects the suffix and emits `emscripten::async()` on the binding so the call returns a `Promise` on the JS side and the C++ stack can suspend mid-execution.':
        '啟用 `-sJSPI` 後，**任何需要以 JSPI 包裝的 C++ 方法或函式，名稱都必須以 `_JSPI` 結尾**。crossbind 的自動綁定器會偵測這個後綴，並在綁定上產生 `emscripten::async()`，這樣呼叫在 JS 端會回傳 `Promise`，C++ 堆疊也可以在執行途中暫停。',
    'The auto-generated bridge becomes:': '自動產生的橋接層會變成：',
    'Every async registration is guarded behind `CROSSBIND_JSPI`, which crossbind defines only for targets whose `emccFlags` include `-sJSPI`. One bridge file serves every target of a package, so on a target **without** the flag a `_JSPI` binding is simply absent on the JS side, and the build logs `_JSPI bindings skipped: this target links without -sJSPI`, instead of aborting emsdk DEBUG builds at embind registration time ("Async bindings are only supported with JSPI").':
        '每個非同步註冊都受 `CROSSBIND_JSPI` 保護，crossbind 只為 `emccFlags` 包含 `-sJSPI` 的目標定義它。一個套件的所有目標共用一個橋接層檔案，因此在**沒有**該選項的目標上，`_JSPI` 綁定在 JS 端根本不存在，建置會記錄 `_JSPI bindings skipped: this target links without -sJSPI`，而不是在 embind 註冊時中止 emsdk 的 DEBUG 建置（「Async bindings are only supported with JSPI」）。',
    'On the JS side, call the function with the suffix preserved and `await` it:': '在 JS 端，保留後綴呼叫該函式，並 `await` 它：',
    'If you forget the suffix, the binding stays synchronous; calls into JS promises from inside that C++ function will then crash with `Cannot suspend without JSPI` at runtime.':
        '如果忘了加後綴，綁定會保持同步；之後在該 C++ 函式內部呼叫 JS Promise 時，會在執行階段以 `Cannot suspend without JSPI` 當機。',
    "A module runs its `_JSPI` calls one at a time: a call made while another is pending starts once that one settles. Suspended calls share the module's C stack, so two that resumed out of order would overwrite each other's frames. A `_JSPI` call that a callback of another one starts therefore waits for the outer call to end, and the outer call must not wait for it.":
        '模組一次只執行一個 `_JSPI` 呼叫：在另一個呼叫尚未完成時發出的呼叫，會等那個呼叫有結果後才開始。被暫停的呼叫共用模組的 C 堆疊，如果兩個呼叫以錯亂的順序恢復，就會覆寫彼此的堆疊框架。因此，由另一個呼叫的回呼發起的 `_JSPI` 呼叫會等待外層呼叫結束，而外層呼叫不能等待它。',
    'Where JSPI actually works (verified against the playgrounds):': 'JSPI 實際可用的地方（已在 Playground 中驗證）：',
    '**Node (st and mt)**: works; Node 24.20 and later, which crossbind requires, run JSPI by default, and Node 26 refuses the old `--experimental-wasm-jspi` flag.':
        '**Node（st 和 mt）：**可用；crossbind 要求的 Node 24.20 及更新版本預設就會執行 JSPI，Node 26 會拒絕舊的 `--experimental-wasm-jspi` 旗標。',
    '**Browser, st runtime**: Chromium only. Firefox and WebKit ship no `WebAssembly.Suspending`, and a glue linked with `-sJSPI` refuses to boot there even if nothing ever suspends.':
        '**瀏覽器，st 執行環境：**僅限 Chromium。Firefox 和 WebKit 沒有提供 `WebAssembly.Suspending`，用 `-sJSPI` 連結的膠水程式碼在那裡即使從不暫停也會拒絕啟動。',
    '**Browser, mt (pthreads) runtime**: do NOT combine with `-sJSPI`. The pthread mailbox enters wasm outside a promising export, so Chromium throws `SuspendError: trying to suspend without WebAssembly.promising` at boot. The mt web playgrounds deliberately carry no JSPI flag for this reason.':
        '**瀏覽器，mt（pthreads）執行環境：**不要與 `-sJSPI` 一起使用。pthread 的信箱（mailbox）在 promising 匯出之外進入 wasm，因此 Chromium 會在啟動時拋出 `SuspendError: trying to suspend without WebAssembly.promising`。基於這個原因，mt 的網頁 Playground 刻意不帶 JSPI 選項。',
    "Use cases: callbacks into JS that fetch network data, awaiting JS promises mid-C++. Don't enable it unless you specifically need synchronous cross-boundary `await`. See [Performance and size](/guide/performance/#overrides) for what is safe to override.":
        '使用情境：呼叫 JS 中擷取網路資料的回呼、在 C++ 執行途中等待 JS Promise。除非確實需要跨邊界的同步 `await`，否則不要啟用它。哪些設定可以安全地覆寫，請參閱[效能與大小](/guide/performance/#overrides)。',
};
