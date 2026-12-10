// The guide's "C++" page (src/guide/pages/cpp.js) in Chinese (Taiwan), keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        '可以自動綁定的 C++ 子集、型別對照表，以及如何包裝其餘部分。',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        '不需要撰寫任何綁定巨集：產生器會讀取你的標頭檔並寫出橋接層。它支援 C++ 的一個子集。子集之內的一切都能綁定；子集之外的部分，請用可以綁定的東西把 API 包裝起來。',
    'The rules': '規則',
    'The public surface belongs in the header': '公開介面要放在標頭檔中',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        '綁定器只讀取標頭檔：只在 `.cpp` 中定義的類別、包住 API 的匿名命名空間，或檔案範圍的 `static` 函式，它都看不到。public 成員會被綁定，private 成員不會。',
    'A class binds with its first base': '類別只連同第一個基底類別一起綁定',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        '單一繼承可以正常運作，包括 `virtual` 方法。有多個基底類別的類別仍然可以綁定，但只會帶上第一個基底類別：其他基底類別的成員在 JavaScript 中不存在，在需要其他基底類別的地方也不接受這個物件。對於這類成員，請在類別中加入一個自己的方法來呼叫它，或改用組合。',
    'Templates bind through a plain class or function': '樣板透過一般的類別或函式綁定',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        '樣板本身不會被綁定，明確具現化或別名也無法改變這一點。請在你想在 JavaScript 中使用的具現化之上，加一個一般的類別或函式：',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        '要以某個名稱綁定 `Buffer<int>` 本身，請手動註冊它：請參閱[應急方案](#escape)。',
    'Overloads differ by argument count': '多載依引數個數區分',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        '呼叫會對應到參數個數與傳入引數個數相同的多載。如果兩個多載的參數個數相同，只會綁定先宣告的那個，建置時會為另一個印出 `embind cannot bind another overload of …, ignored.`：請幫它換個名稱。',
    'Fields are properties': '欄位就是屬性',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        '類別或 C 結構中數字、`bool` 和 `std::string` 型別的 public 欄位，可以當作屬性讀寫。vector、`shared_ptr` 或類別型別的欄位需要存取子方法，陣列則不會被綁定。',
    'Three static names are taken': '三個靜態名稱已被占用',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'JavaScript 類別是一個函式，它本身已經有 `length`、`name` 和 `prototype`。與這些名稱同名的靜態方法會被略過，建置也會提示：`Static method length cannot become a property of a JavaScript class, skipped.` 請在包裝類別中給它另取一個名稱。',
    'unique_ptr parameters': 'unique_ptr 參數',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        '函式可以回傳 `std::unique_ptr`：JavaScript 會取得並擁有該物件。接受它作為參數的函式、方法或建構子會被略過，建置時會為它印出一行訊息：因為這樣的呼叫會銷毀 JavaScript handle（控制代碼）仍持有的物件。請改為接受參考；如果 C++ 要保留該物件，則接受 `std::shared_ptr`。',
    'Primitive types': '基本型別',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`、`short`、`int` 及其無號形式',
    'a `char` parameter also takes a one-character string': '`char` 參數也接受單一字元的字串',
    'takes a `BigInt` or a safe-integer `Number`': '接受 `BigInt` 或安全整數範圍內的 `Number`',
    '`Number` on wasm32, `BigInt` on React Native': '在 wasm32 上為 `Number`，在 React Native 上為 `BigInt`',
    'see [pointers](#pointers)': '請參閱[指標](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`': '值本身，為空時為 `null`；作為參數時也接受 `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17；作為函式的最後一個引數時可以省略。`T` 是 [vector](#containers) 可以容納的型別',
    anything: '任意值',
    'the untyped escape hatch': '無型別的應急方案',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        '型別錯誤的引數會拋出 `TypeError`，而不是以 0 傳過去。列舉參數接受該列舉的成員或它的數值。',
    'Vectors, maps and enums': 'vector、map 和列舉',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'vector 以產生的名稱綁定：`VectorChar`、`VectorUChar`、`VectorShort`、`VectorInt`、`VectorInt64`、`VectorFloat`、`VectorDouble` 和 `VectorString`。物件的 vector 寫作 `std::vector<std::shared_ptr<MyClass>>`，會變成 `VectorMyClass`；以值存放類別的 vector 無法綁定。',
    'To work with plain arrays, convert with two module helpers:': '要使用一般陣列，請用模組提供的兩個輔助函式轉換：',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'map 的綁定方式相同（`MapIntInt`、`MapStringString`、`MapStringInt`、`MapIntString`）。列舉（不論是 `enum` 還是 `enum class`）會以成員名稱為鍵的物件形式出現。',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        '使用其他型別（`std::pair`、`std::tuple`、`std::array`、`std::set`、`std::unordered_map`、`std::variant`、`bool` 的 vector 或 vector 的 vector）的函式仍會被綁定，但呼叫時會拋出：`Cannot call … due to unbound types`。請回傳結構或上述容器之一，或[手動](#escape)註冊該型別。',
    'Worker mode returns arrays': 'worker 模式回傳陣列',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        '在 worker 模式下，回傳的 `std::vector` 會以一般陣列而不是 vector 的形式送達。`m.toArray()` 兩者都接受，所以使用它的程式碼在兩種情況下都能運作。',
    Pointers: '指標',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        '原始指標可以綁定。無法成為物件的內容會以 handle 的形式傳遞：一個不透明的 `NativePointer`，它保存位址，並擁有 crossbind 為它配置的記憶體。',
    '`const char *` parameter': '`const char *` 參數',
    'a string, a handle or `null`': '字串、handle 或 `null`',
    '`const char *` return': '`const char *` 回傳值',
    'a string or `null`': '字串或 `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`、`void *`、`T **`、指向數字的指標',
    'a handle': 'handle',
    '`T *` to a class or struct the header binds': '指向標頭檔所綁定之類別或結構的 `T *`',
    'an instance': '實例',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)': '指向標頭檔只有宣告之型別（`sqlite3`、`PJ`）的 `T *`',
    '`int &`, `double &`, `std::string &` out-parameters': '`int &`、`double &`、`std::string &` 輸出參數',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        '來自 `allocPointer` 或 `allocString` 的 handle，呼叫後再讀回',
    'function pointer': '函式指標',
    'a JavaScript function, a handle or `null`': 'JavaScript 函式、handle 或 `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        '每個綁定了指標的模組也會匯出用來建立和讀取 handle 的輔助函式：`cstring` 和 `readCString`、`allocBuffer` 和 `allocPointer`（以零填滿）、`allocString` 和 `readString`、`readNumberAt` 和 `writeNumberAt`、`readPointerAt` 和 `writePointerAt`、`readBuffer`（回傳 `Uint8Array` 副本）和 `writeBuffer`，以及 `releaseCallback`。',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        '只有 `const char *` 會轉換成字串。`char *` 結果是函式庫交給你的記憶體：它保持為 handle，你讀取之後要依該函式庫的方式釋放。為 `const char *` 傳入的字串只在呼叫期間有效；如果 C 會保留這個指標，請傳入 `cstring` handle，並一直保留到 C 用完為止。',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        '當作函式指標傳入的 JavaScript 函式會佔用模組中的一個槽位，直到 `releaseCallback(fn)` 將它釋放。使用 `useWorker: true` 時，handle 是代理物件，JavaScript 函式無法傳進 worker。',
    'Constants and macros': '常數與巨集',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        '值為數字、字元、字串或布林值的 `#define`，以及這些型別的 `const` 或 `constexpr` 全域變數，都會綁定為模組常數。只有你匯入的名稱才會被綁定，所以成千上萬個巨集在你用到之前都沒有任何成本：',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        '呼叫一個已綁定函式的類函式巨集、為一個函式重新命名的巨集、可變參數函式和可變的全域變數也能綁定，但前提是你在 `import { ... }` 中寫出它們的名稱；`import * as` 無法匯入其中任何一個。詳情請見 [C++ 型別](/reference/bindings/cpp/)。',
    'What a library header binds': '函式庫的標頭檔會綁定什麼',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        '你自己的標頭檔會綁定所有函式和類別。依賴的標頭檔（crossbind 的[函式庫](/guide/prebuilt-libraries/)或 [ConanCenter](/guide/conan/) 套件）會綁定它的列舉、你匯入的函式以及這些函式用到的類別（連同基底類別）。你匯入的內容都沒用到的部分會被略過，只有這些部分使用的函式庫程式碼也一樣。',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`、`import()`、`require`、單獨的 `import 'x.h'` 以及只匯入 `initNative`，都會綁定整個標頭檔。除此之外，透過模組物件呼叫的函式（`m.GDALVersionInfo()`）仍需要具名匯入；否則呼叫會以 `m.GDALVersionInfo is not a function` 失敗。開發伺服器會在你儲存檔案時綁定新匯入的函式。",
    Exceptions: '例外',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        '回報失敗時，請在 C++ 中拋出例外並在 JavaScript 中捕捉，而不是使用狀態碼或輸出參數。',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        '在 wasm 上，訊息為 `"<type>: <what()>"`，兩個部分也可以分別透過 `e.cppType` 和 `e.cppMessage` 取得。在 React Native（JSI）和 Node-API 附加元件中，它就是 `what()` 的純文字。',
    Memory: '記憶體',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        'handle 只釋放 crossbind 為它配置的記憶體。物件何時被釋放、何時需要呼叫 `.delete()`，請參見[物件生命週期](/guide/object-lifetime/)。',
    'Wrapping what does not fit': '包裝不適用的部分',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        '對於充滿樣板、多重繼承或大量指標呼叫的函式庫，請在它前面放一個簡潔的類別。包裝類別會被綁定，上游型別則留在包裝類別內部。',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        '應用程式把包裝程式碼放在 `src/native` 中。發布的套件會自帶包裝，所以每個安裝它的人都能用到。',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "每個標頭檔和 Rust 匯入的型別都會產生在 `.crossbind/` 下。如何設定，以及 worker 模式下的 `dts: 'promise'`，請參閱 [Runtime API](/reference/js/init-native/#types)。",
    'The escape hatch': '應急方案',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        '當規則和包裝類別都不適用時，在標頭檔旁手寫一個 SWIG 介面檔。它可以用一個名稱綁定樣板實例、註冊產生器不支援的容器，或為類別加上它缺少的方法：參見[自訂綁定](/guide/custom-bindings/)。',
    Note: '備註',
};
