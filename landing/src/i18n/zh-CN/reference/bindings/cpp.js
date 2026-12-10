// The reference's "C++ types" page (src/reference/pages/bindings/cpp.js) in Chinese (China), keyed by its English.
export default {
    'C++ types': 'C++ 类型',
    'The rules for C++ that crossbind binds, and the JSPI flag.': 'crossbind 所绑定的 C++ 的规则，以及 JSPI 标志。',
    'crossbind generates the bindings: there are no `EMSCRIPTEN_BINDINGS` macros to write. It binds a subset of C++; these are its rules.':
        '绑定由 crossbind 生成：不需要编写 `EMSCRIPTEN_BINDINGS` 宏。它只绑定 C++ 的一个子集，规则如下。',
    '1. Pointers cross as handles, const char * as strings': '1. 指针以句柄形式传递，const char * 以字符串形式传递',
    'Raw pointers bind. What the generator cannot turn into an object crosses as a `NativePointer` handle: an opaque JS object that carries the address and owns whatever crossbind allocated for it.':
        '裸指针可以绑定。生成器无法转换为对象的内容会以 `NativePointer` 句柄的形式传递：这是一个不透明的 JS 对象，它保存地址，并拥有 crossbind 为它分配的所有内存。',
    '`const char *` parameter: a `string`, a handle or `null`.': '`const char *` 参数：`string`、句柄或 `null`。',
    '`const char *` return, or callback argument without a following integer: a `string` or `null`.':
        '`const char *` 返回值，或后面没有紧跟整数的回调参数：`string` 或 `null`。',
    '`const char *` callback argument immediately followed by an integer: a handle or `null`; read it with `readBuffer(pointer, length)`.':
        '后面紧跟整数的 `const char *` 回调参数：句柄或 `null`；用 `readBuffer(pointer, length)` 读取。',
    '`char *`, `unsigned char *`, `void *`, `T **`, and pointers to numbers, enums or types the bridge does not know: a handle.':
        '`char *`、`unsigned char *`、`void *`、`T **`，以及指向数字、枚举或桥接层不认识的类型的指针：句柄。',
    '`T *` returning a class the bridge knows: an instance.': '返回桥接层认识的类的 `T *`：实例。',
    '`T *` parameter of a struct the imported header defines, `extern "C"` or not: an instance.':
        '所导入的头文件中定义的结构体的 `T *` 参数（无论是否 `extern "C"`）：实例。',
    '`T *` parameter of a struct the bridge only sees declared (`sqlite3`, `PJ`): a handle.':
        '桥接层只看到声明的结构体（`sqlite3`、`PJ`）的 `T *` 参数：句柄。',
    '`T *` field of a struct: reads as an instance when `T` is a struct the same header binds, otherwise as a handle; takes either, or `null`.':
        '结构体的 `T *` 字段：当 `T` 是同一头文件绑定的结构体时读取为实例，否则读取为句柄；写入时两者皆可，也可以是 `null`。',
    '`int &`, `double &`, `std::string &` out-parameters: a handle from `allocPointer` or `allocString`, read back afterwards.':
        '`int &`、`double &`、`std::string &` 输出参数：来自 `allocPointer` 或 `allocString` 的句柄，调用后再读回。',
    'Function pointer parameter or field: a JavaScript function, a handle another binding returned, or `null`; a field reads as a handle.':
        '函数指针参数或字段：JavaScript 函数、其他绑定返回的句柄，或 `null`；字段读取为句柄。',
    'Any other pointer argument inside a callback: always a handle.': '回调中的其他任何指针参数：始终是句柄。',
    'Every module that binds a pointer also exports these helpers:': '每个绑定了指针的模块还会导出以下辅助函数：',
    '`cstring(text)` and `readCString(handle)`;': '`cstring(text)` 和 `readCString(handle)`；',
    '`allocBuffer(bytes)` and `allocPointer(count)`, both zero-filled;':
        '`allocBuffer(bytes)` 和 `allocPointer(count)`，都以零填充；',
    '`allocString(text)` and `readString(handle)`;': '`allocString(text)` 和 `readString(handle)`；',
    '`readNumberAt(handle, index, kind)` and `writeNumberAt(handle, index, kind, value)`, with kinds `int8` … `uint64`, `float32` and `float64`;':
        '`readNumberAt(handle, index, kind)` 和 `writeNumberAt(handle, index, kind, value)`，kind 可以是 `int8` … `uint64`、`float32` 和 `float64`；',
    '`readPointerAt` and `writePointerAt`;': '`readPointerAt` 和 `writePointerAt`；',
    '`readBytes(handle, length)` and `writeBytes(handle, u16string)`, one byte per character;':
        '`readBytes(handle, length)` 和 `writeBytes(handle, u16string)`，每个字符一个字节；',
    '`readBuffer(handle, length)`, which returns a `Uint8Array` copy, and `writeBuffer(handle, bytes)`, which copies any `ArrayBuffer` or view of one (a `Uint8Array`, a Node `Buffer`);':
        '`readBuffer(handle, length)`，返回 `Uint8Array` 副本；`writeBuffer(handle, bytes)`，复制任何 `ArrayBuffer` 或其视图（`Uint8Array`、Node 的 `Buffer`）；',
    '`releaseCallback(fn)`, which frees a callback slot.': '`releaseCallback(fn)`，释放一个回调槽位。',
    'Only the const form converts: C APIs copy a `const char *` input, while a `char *` result is memory the library handed over, so it stays a handle you read and free explicitly. On worker-backed browser builds handles and instances are proxies, `instanceof NativePointer` holds only on direct runtimes, and JS functions cannot cross into a worker.':
        '只有 const 形式会被转换：C API 会复制 `const char *` 输入，而 `char *` 结果是库交出的内存，因此它仍然是句柄，需要你显式读取和释放。在使用 worker 的浏览器构建中，句柄和实例都是代理对象，`instanceof NativePointer` 只在直接模式的运行环境中成立，JS 函数也无法传入 worker。',
    'A string passed for a `const char *` is a copy that lives for the call. When C keeps the pointer afterwards (`sqlite3_bind_text` with `SQLITE_STATIC`), pass a `cstring` handle and keep it until C is done with it, or let C take its own copy (`SQLITE_TRANSIENT`).':
        '为 `const char *` 传入的字符串是一个副本，只在调用期间有效。如果 C 在调用之后仍保留该指针（例如使用 `SQLITE_STATIC` 的 `sqlite3_bind_text`），请传入 `cstring` 句柄并保留它，直到 C 不再使用；或者让 C 自己复制一份（`SQLITE_TRANSIENT`）。',
    "A callback's `const char *` followed by an integer may describe bytes with embedded NULs or no terminator. It stays a handle, so Expat's character-data handler can read exactly `readBuffer(text, length)`. If that integer is a status rather than a length and the library guarantees a terminated string, use `readCString(text)`. Read the data while the callback runs; the handle does not keep the library's buffer alive.":
        '回调中后面跟着整数的 `const char *` 可能表示含有内嵌 NUL 或没有终止符的字节。它保持为句柄，因此 Expat 的字符数据处理器可以准确读取 `readBuffer(text, length)`。如果该整数是状态而不是长度，并且库保证字符串有终止符，请使用 `readCString(text)`。请在回调运行期间读取数据；句柄不会让库的缓冲区保持有效。',
    'Integer and enum parameters take numbers. An enum parameter also takes a member (`await Mode.Fast`), an integer parameter takes an enum member as its value, and a `char` parameter takes a one-character string as its code; anything else throws a `TypeError` instead of crossing as 0. A 64-bit integer (`int64_t`, `long long`, and on React Native also `long` and `size_t`) crosses as a BigInt and takes a BigInt or a safe-integer Number; on wasm32 `long` and `size_t` are 32-bit Numbers.':
        '整数和枚举参数接受数字。枚举参数还接受枚举成员（`await Mode.Fast`），整数参数接受枚举成员并取其值，`char` 参数接受单字符字符串并取其字符码；其他任何值都会抛出 `TypeError`，而不是以 0 传递。64 位整数（`int64_t`、`long long`，在 React Native 上还有 `long` 和 `size_t`）以 BigInt 传递，接受 BigInt 或安全整数范围内的 Number；在 wasm32 上，`long` 和 `size_t` 是 32 位的 Number。',
    '2. C++11 minimum, C++17 recommended': '2. 最低 C++11，推荐 C++17',
    'Build defaults assume modern C++. Use:': '构建的默认设置以现代 C++ 为前提。可以使用：',
    '`std::vector` of `char`, `unsigned char`, `short`, `int`, `int64_t`, `float`, `double` or `std::string`, and of `std::shared_ptr<T>` for a class the header binds':
        '元素为 `char`、`unsigned char`、`short`、`int`、`int64_t`、`float`、`double` 或 `std::string` 的 `std::vector`，以及元素为头文件所绑定的类的 `std::shared_ptr<T>` 的 vector',
    '`std::map` from `int` or `std::string` to `int` or `std::string`':
        '从 `int` 或 `std::string` 映射到 `int` 或 `std::string` 的 `std::map`',
    '`std::shared_ptr<T>` for heap-allocated objects you return to JS': '`std::shared_ptr<T>`，用于返回给 JS 的堆分配对象',
    '`std::optional<T>` (C++17) of a type the vector line names': '`std::optional<T>`（C++17），T 为 vector 那一行列出的类型',
    'Range-based for, `auto`, lambdas, `nullptr`': '基于范围的 for、`auto`、lambda、`nullptr`',
    "A vector parameter takes a vector instance, which `Module.toVector` builds. A wasm build also takes a plain array: for every vector parameter in worker mode, and for a module function's or constructor's in direct mode. A `std::vector` returned by value is a vector on direct runtimes (wasm and JSI), freed like any value JavaScript owns ([Object lifetime](/guide/object-lifetime/)), and a plain array on worker runtimes; `Module.toArray` takes both.":
        'vector 参数接受 vector 实例，可以用 `Module.toVector` 构建。wasm 构建也接受普通数组：在 worker 模式下适用于每个 vector 参数，在直接模式下适用于模块函数或构造函数的 vector 参数。按值返回的 `std::vector` 在直接模式的运行环境（wasm 和 JSI）中是 vector，与 JavaScript 拥有的任何值一样被释放（[对象生命周期](/guide/object-lifetime/)），在 worker 运行环境中则是普通数组；`Module.toArray` 两者都接受。',
    "An empty `std::optional` arrives as `null` on every runtime, as a null pointer does. An optional parameter takes `null` or `undefined` for an empty one, and a function's or method's last one can be left out; a constructor's cannot.":
        '空的 `std::optional` 在每个运行环境中都以 `null` 到达，与空指针相同。optional 参数接受 `null` 或 `undefined` 表示空值，函数或方法的最后一个 optional 参数可以省略，构造函数的则不行。',
    'A function whose signature names another type still binds, and throws when it is called: `Cannot call minMax due to unbound types`. That goes for `std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` and `std::variant`, and for a vector, map or optional the list above leaves out, such as a vector of `bool`, of vectors, or of a class by value. Return a struct or a listed container, or register the type by hand ([Register a type by hand](/guide/custom-bindings/#register)).':
        '签名中使用了其他类型的函数仍会被绑定，但调用时会抛出：`Cannot call minMax due to unbound types`。这适用于 `std::pair`、`std::tuple`、`std::array`、`std::set`、`std::unordered_map` 和 `std::variant`，以及上面列表未包含的 vector、map 或 optional，例如 `bool` 的 vector、vector 的 vector，或按值存放类的 vector。请返回结构体或列出的容器，或者手动注册该类型（[手动注册类型](/guide/custom-bindings/#register)）。',
    'Avoid:': '避免：',
    "A `std::unique_ptr` parameter, by value, as an rvalue or through a const reference, an alias such as GEOS's `Geometry::Ptr` included. The call would destroy the object the JavaScript handle still holds, so the function, method or constructor is left out, and the build prints a line for it: `crossbind: native.h:21: takeTool takes a std::unique_ptr, so embind cannot bind it; skipped.` Take a reference, or a `std::shared_ptr` when C++ keeps the object. Returning a `std::unique_ptr` is fine: JavaScript gets the instance and owns it.":
        '按值、以右值或通过 const 引用接受的 `std::unique_ptr` 参数，包括 GEOS 的 `Geometry::Ptr` 等别名。这样的调用会销毁 JavaScript 句柄仍在持有的对象，因此该函数、方法或构造函数会被略过，构建时会为它输出一行提示：`crossbind: native.h:21: takeTool takes a std::unique_ptr, so embind cannot bind it; skipped.` 请改为接受引用；如果 C++ 要保留该对象，则接受 `std::shared_ptr`。返回 `std::unique_ptr` 没有问题：JavaScript 得到该实例并拥有它。',
    'C-style strings (`char*`) and C-style arrays (`int[]`) in public API':
        '公共 API 中的 C 风格字符串（`char*`）和 C 风格数组（`int[]`）',
    'Custom allocators, placement new, manual `malloc`/`free` exposed to JS':
        '暴露给 JS 的自定义分配器、placement new、手动 `malloc`/`free`',
    '3. Class members must be public to bind': '3. 类成员必须是 public 才能绑定',
    'Private members simply do not appear in JavaScript.': 'private 成员根本不会出现在 JavaScript 中。',
    "Public value fields (numbers, `bool`, `std::string`) bind on every runtime as properties, so `m.rows` reads and writes from JavaScript on Node.js, in the browser (in worker mode through the proxy: `await b.rows`) and on React Native. Fields of vector, `shared_ptr` or class type need accessor methods. The same goes for C structs, `typedef struct { ... } Name;` and `typedef struct tag { ... } alias;` included: fields of arithmetic types, directly or through a typedef such as `uInt` or `size_t`, are properties, read as the build's preprocessor sees them. An enum field reads and writes its underlying integer and also takes a member of the enum. A pointer field, `T *` or a pointer typedef such as `voidpf`, reads as an instance when it points to a struct the same header binds (`cinfo.comp_info`, `marker.next`) and as a handle otherwise (a pointer typedef declared in another header reads as a handle), read-only for a pointer to const. The instance owns nothing: deleting it leaves the library's memory alone. The field takes a handle, `null` or such an instance, so `stream.next_in = input` points zlib at an `allocBuffer` block; C keeps only the address, so keep that handle while the library uses it. On worker runtimes a field write reaches the worker ahead of the calls made after it. A function-pointer field, directly declared or through a typedef, reads as a handle and takes a C function handle, a JavaScript function on direct runtimes, or `null`. Clear a retained JavaScript callback from the field before calling `releaseCallback(fn)`. Arrays and struct fields are not bound.":
        'public 值字段（数字、`bool`、`std::string`）在每个运行环境中都绑定为属性，因此在 Node.js、浏览器（worker 模式下通过代理：`await b.rows`）和 React Native 上，都可以从 JavaScript 读写 `m.rows`。vector、`shared_ptr` 或类类型的字段需要访问器方法。C 结构体也是如此，包括 `typedef struct { ... } Name;` 和 `typedef struct tag { ... } alias;`：算术类型的字段（直接声明或通过 `uInt`、`size_t` 等 typedef）是属性，按构建的预处理器所看到的样子读取。枚举字段读写其底层整数，也接受该枚举的成员。指针字段（`T *` 或 `voidpf` 等指针 typedef）在指向同一头文件绑定的结构体时读取为实例（`cinfo.comp_info`、`marker.next`），否则读取为句柄（在其他头文件中声明的指针 typedef 读取为句柄）；指向 const 的指针是只读的。该实例不拥有任何内容：删除它不会影响库的内存。字段接受句柄、`null` 或这样的实例，因此 `stream.next_in = input` 会让 zlib 指向一个 `allocBuffer` 内存块；C 只保留地址，因此在库使用期间要保留该句柄。在 worker 运行环境中，字段写入会先于其后发出的调用到达 worker。函数指针字段（直接声明或通过 typedef）读取为句柄，接受 C 函数句柄、直接模式运行环境中的 JavaScript 函数，或 `null`。在调用 `releaseCallback(fn)` 之前，请先从字段中清除被保留的 JavaScript 回调。数组和结构体类型的字段不会被绑定。',
    '4. A class binds with its first base': '4. 类只随第一个基类绑定',
    'Single-base inheritance binds, `virtual` methods and a `virtual` base included.':
        '单继承可以绑定，包括 `virtual` 方法和 `virtual` 基类。',
    'Of several bases only the first is bound. The class still binds and the build says nothing, but the members of its other bases are missing in JavaScript (`both.size is not a function`), `instanceof` holds for the first base only, and passing the object where another base is expected throws. A diamond binds the same way, along its first base. For a member of another base, give the class a method of its own that calls it, or use composition.':
        '有多个基类时，只绑定第一个基类。类仍然会被绑定，构建也不会给出任何提示，但其他基类的成员在 JavaScript 中不存在（`both.size is not a function`），`instanceof` 只对第一个基类成立，在需要其他基类的地方传入该对象会抛出异常。菱形继承也以同样的方式沿第一个基类绑定。对于其他基类的成员，请给这个类添加一个自己的方法来调用它，或者改用组合。',
    '5. Templates bind through a plain class or function': '5. 模板通过普通的类或函数绑定',
    'A class or function template does not bind, and naming an instantiation does not change that: an explicit instantiation (`template class Buffer<int>;`) and an alias (`using IntBuffer = Buffer<int>;`) bind nothing, and a class derived from `Buffer<int>` binds with its own members only. The build says nothing. A function that takes or returns a `Buffer<int>` binds, and throws when it is called: `Cannot call makeBuffer due to unbound types`.':
        '类模板或函数模板不会被绑定，指明某个实例化也不会改变这一点：显式实例化（`template class Buffer<int>;`）和别名（`using IntBuffer = Buffer<int>;`）都不会绑定任何内容，派生自 `Buffer<int>` 的类只绑定它自己的成员。构建不会给出任何提示。接受或返回 `Buffer<int>` 的函数会被绑定，但调用时会抛出：`Cannot call makeBuffer due to unbound types`。',
    'Put a plain class or function over the instantiation:': '在实例化之上包一层普通的类或函数：',
    'To bind `Buffer<int>` itself under a name, register it by hand: [Register a type by hand](/guide/custom-bindings/#register).':
        '要以某个名称绑定 `Buffer<int>` 本身，请手动注册它，见[手动注册类型](/guide/custom-bindings/#register)。',
    '6. The garbage collector frees what JS owns; .delete() frees it now': '6. 垃圾回收器释放 JS 拥有的内容；.delete() 立即释放',
    "An instance made with `new`, a value a call returns and a vector `toVector` builds are freed when the garbage collector reclaims their handle, on every runtime with `FinalizationRegistry`; `.delete()` frees one at once, and is the only way on React Native before 0.88, whose Hermes has none. A handle releases what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`) when it goes away. An object reached through a raw pointer, and memory a library returns through one, stay the library's: free it through the library's own function. A pointer a method or a field hands out keeps the object it came from alive while its handle lives. See [Object lifetime](/guide/object-lifetime/).":
        '用 `new` 创建的实例、调用返回的值，以及 `toVector` 构建的 vector，会在垃圾回收器回收其句柄时被释放，这适用于所有提供 `FinalizationRegistry` 的运行环境；`.delete()` 会立即释放，在 0.88 之前的 React Native 上（其 Hermes 没有它）这是唯一的方式。句柄消失时，会释放 crossbind 为它分配的内存（`allocBuffer`、`allocPointer`、`allocString`、`cstring`）。通过裸指针访问的对象，以及库通过裸指针返回的内存，仍归库所有：请通过库自己的函数释放。方法或字段交出的指针，会在其句柄存在期间让它所来自的对象保持存活。参见[对象生命周期](/guide/object-lifetime/)。',
    '7. Exceptions: thrown C++ exceptions become JS exceptions': '7. 异常：抛出的 C++ 异常会成为 JS 异常',
    '`throw std::runtime_error("...")` in C++ arrives as a thrown JavaScript `Error` with the message. Report failures this way rather than with out-parameters or status codes.':
        'C++ 中的 `throw std::runtime_error("...")` 会以带有该消息的 JavaScript `Error` 抛出。请用这种方式报告失败，而不是使用输出参数或状态码。',
    'In JS:': '在 JS 中：',
    'The exception arrives as a JavaScript `Error` with its text on every runtime. On wasm, `.message` is `"<type>: <what()>"` (e.g. `std::invalid_argument: sqrt of negative`), with the parts also in `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon, `.message` is the plain `what()` text.':
        '在每个运行环境中，异常都会以带有其文本的 JavaScript `Error` 到达。在 wasm 上，`.message` 为 `"<type>: <what()>"`（例如 `std::invalid_argument: sqrt of negative`），两部分也可分别通过 `e.cppType` 和 `e.cppMessage` 获取。在 React Native（JSI）和 Node-API 插件中，`.message` 就是 `what()` 的纯文本。',
    '8. Constants bind when the app imports them': '8. 常量在应用导入时绑定',
    'A `#define` whose value is a number, a character, a string or a boolean, and a `const` or `constexpr` global of those types, bind as module constants. Only the names the app imports from the header bind, so a header with thousands of macros costs nothing until one is used:':
        '值为数字、字符、字符串或布尔值的 `#define`，以及这些类型的 `const` 或 `constexpr` 全局变量，都会绑定为模块常量。只有应用从头文件导入的名称才会被绑定，因此一个有成千上万个宏的头文件，在用到其中某个宏之前不占任何开销：',
    "Numbers of every width arrive as Numbers, exact up to 2^53; a `char` arrives as its code (`'A'` is 65), a string as a string, `true` and `false` as booleans.":
        "各种宽度的数字都以 Number 到达，在 2^53 以内是精确的；`char` 以其字符码到达（`'A'` 为 65），字符串以字符串到达，`true` 和 `false` 以布尔值到达。",
    'In a worker, the browser default, a constant arrives like every name of the module: read it with `await` (`const ok = await Z_OK`). Unread, it is a proxy, so `code === Z_OK` is false and `A | B` is 0.':
        '在 worker 中（浏览器的默认方式），常量与模块的其他名称一样到达：用 `await` 读取它（`const ok = await Z_OK`）。未读取时它是一个代理对象，因此 `code === Z_OK` 为 false，`A | B` 为 0。',
    "A macro the header takes from another header imports through it, as in C: zlib's `MAX_WBITS` comes from `zconf.h`.":
        '头文件从另一个头文件得到的宏，可以通过该头文件导入，与 C 中相同：zlib 的 `MAX_WBITS` 来自 `zconf.h`。',
    "A value with a cast, as in Expat's `#define XML_TRUE ((XML_Bool)1)` or curl's `(((unsigned long)1) << 4)`, binds when the app imports it by name and every cast is to a number type: a built-in one, a standard typedef such as `size_t`, or a typedef of one that the header declares. SWIG itself drops such a `#define`, so `import * as` does not bind it.":
        '带有类型转换的值，例如 Expat 的 `#define XML_TRUE ((XML_Bool)1)` 或 curl 的 `(((unsigned long)1) << 4)`，在应用按名称导入它、并且每个转换的目标都是数字类型时会被绑定：内置类型、`size_t` 等标准 typedef，或头文件声明的这类类型的 typedef。SWIG 本身会丢弃这样的 `#define`，因此 `import * as` 不会绑定它。',
    "Each platform's compiler reads the macro itself, so a value inside `#if` follows the target.":
        '每个平台的编译器都会自己读取宏，因此 `#if` 中的值会随目标平台而变。',
    "`import * as zlib from '@crossbind/extension-zlib/zlib.h'` binds every constant SWIG sees in the header, as do `import()`, `import 'x.h'` and `require`, which hand the app the whole module too.":
        "`import * as zlib from '@crossbind/extension-zlib/zlib.h'` 会绑定 SWIG 在头文件中看到的每个常量，`import()`、`import 'x.h'` 和 `require` 也是如此，它们同样会把整个模块交给应用。",
    'Macros whose value is a pointer and arrays other than a single string stay unbound: Vite and Rollup reject the import as a missing export, and elsewhere the name is `undefined`. Function-like macros and globals that are not `const` bind as rule 10 describes.':
        '值为指针的宏，以及单个字符串以外的数组，都不会被绑定：Vite 和 Rollup 会把这样的导入当作缺失的导出而拒绝，在其他地方该名称为 `undefined`。函数式宏和非 `const` 的全局变量按规则 10 所述的方式绑定。',
    '`crossbind build` output for a plain browser page or an edge runtime binds no constant: those apps import no header. A Node.js app imports headers through the hooks the build writes, so its constants bind as in a bundler app ([Node.js](/guide/node/#import)).':
        '为普通浏览器页面或边缘运行环境生成的 `crossbind build` 输出不绑定任何常量：这些应用不导入头文件。Node.js 应用通过构建写出的钩子导入头文件，因此它的常量与使用打包工具的应用一样被绑定（[Node.js](/guide/node/#import)）。',
    'A constant first imported while a dev server runs binds the way rule 9 describes for a function.':
        '在开发服务器运行期间首次导入的常量，按规则 9 中对函数所述的方式绑定。',
    "9. A dependency's functions and classes bind when the app imports them": '9. 依赖的函数和类在应用导入时绑定',
    "A header of a dependency (one of crossbind's libraries or a `conan:` package) binds the free functions the app imports from it and the classes those names reach, along with all its enums and the constants rule 8 binds. A class is reached when the app imports it by name, when a function bound for the app takes or returns it, or when a class already reached uses it: as a base, or in the signature of a public member, in this header or another. A function or class no import reaches is left out, and so is the library code only it reaches:":
        '依赖（crossbind 的库或 `conan:` 包）的头文件会绑定应用从中导入的自由函数，以及这些名称所触及的类，连同它的所有枚举和规则 8 所绑定的常量。当应用按名称导入某个类、为应用绑定的函数接受或返回它，或者一个已被触及的类使用它（作为基类，或出现在 public 成员的签名中，无论在这个头文件还是其他头文件中）时，这个类就被触及。任何导入都没有触及的函数或类会被略过，只有它们才用到的库代码也会被略过：',
    "The project's own headers bind every function and class, as do the headers a package binds whole (cpp's `bindings.headers`).":
        '项目自己的头文件会绑定每个函数和类，包整体绑定的头文件（cpp 的 `bindings.headers`）也是如此。',
    "`import * as`, `export *`, `import()`, `import 'x.h'`, `require` and an import of `AllSymbols` hand the app the whole module, so the header binds every function and class. So does a header whose only imports take `initNative` alone. Its constants still follow rule 8.":
        "`import * as`、`export *`、`import()`、`import 'x.h'`、`require` 以及对 `AllSymbols` 的导入，都会把整个模块交给应用，因此头文件会绑定每个函数和类。如果一个头文件的导入都只取 `initNative`，也是如此。它的常量仍然遵循规则 8。",
    'A function or class the app reaches only through the module object (`const m = await initNative(); m.GDALVersionInfo()`) needs a named import too. Without one the call fails with `crossbind: GDALVersionInfo is not bound in the native module` in a worker, and with `m.GDALVersionInfo is not a function` on the page thread.':
        '应用只通过模块对象访问的函数或类（`const m = await initNative(); m.GDALVersionInfo()`）也需要具名导入。没有具名导入时，在 worker 中调用会失败并报 `crossbind: GDALVersionInfo is not bound in the native module`，在页面线程上则报 `m.GDALVersionInfo is not a function`。',
    "A header bound only for the types another one uses (`cpl_error.h` for the `CPLErr` of `gdal.h`) registers the classes the app's imports reach in it and all its enums, but none of its functions. Importing a function of GDAL's C++ header `ogrsf_frmts.h` (`RegisterOGRGeoJSON`) binds that function alone, none of the header's classes.":
        '仅因另一个头文件用到其类型而绑定的头文件（例如为 `gdal.h` 的 `CPLErr` 而绑定的 `cpl_error.h`），会注册应用的导入在其中触及的类及其所有枚举，但不注册任何函数。从 GDAL 的 C++ 头文件 `ogrsf_frmts.h` 导入一个函数（`RegisterOGRGeoJSON`），只会绑定该函数，不会绑定该头文件中的任何类。',
    "An object whose own class no import reaches comes to JavaScript as the reached class it derives from, with that class's members; importing its own class by name gives it its own.":
        '如果对象自身的类没有被任何导入触及，它会以它所派生自的、已被触及的类的身份到达 JavaScript，只带有该类的成员；按名称导入它自己的类，它就会带有自己的成员。',
    "A function declared through a function typedef (OpenSSL's `OSSL_provider_init_fn OSSL_provider_init;`) binds only when imported too, like any free function.":
        '通过函数 typedef 声明的函数（OpenSSL 的 `OSSL_provider_init_fn OSSL_provider_init;`）也和任何自由函数一样，只有被导入时才会绑定。',
    "A Vite or webpack/Rspack dev server binds a newly imported function when the file is saved, and Rollup's watch mode on its next rebuild. Metro binds it when the file is saved too, but the running app gets it only from its next native build (React Native) or a page reload (Expo web), with Metro left running; until then a call fails with `crossbind: compressBound is not bound in the native module`.":
        'Vite 或 webpack/Rspack 的开发服务器会在文件保存时绑定新导入的函数，Rollup 的监听模式则在下一次重新构建时绑定。Metro 也会在文件保存时绑定，但正在运行的应用只有在下一次原生构建（React Native）或页面重新加载（Expo web）之后才能得到它，期间 Metro 保持运行；在此之前，调用会失败并报 `crossbind: compressBound is not bound in the native module`。',
    "A Node.js app binds it on its next `crossbind build`, which `node --import crossbind/node/dev` runs before the app starts once its imports changed; until then Node stops at the import with `does not provide an export named 'compressBound'`.":
        "Node.js 应用会在下一次 `crossbind build` 时绑定它，导入发生变化后，`node --import crossbind/node/dev` 会在应用启动之前运行这次构建；在此之前，Node 会在导入处停止并报 `does not provide an export named 'compressBound'`。",
    "The scan reads JavaScript, TypeScript, Vue, Svelte, HTML scripts, Astro and MDX sources, including nested source folders named `build`, `ios` or `android`. It also follows imports and re-exports through the app's declared dependencies, including their import and browser entry points; it does not scan unrelated installed packages. Root build outputs stay excluded.":
        '扫描会读取 JavaScript、TypeScript、Vue、Svelte、HTML 脚本、Astro 和 MDX 源码，包括名为 `build`、`ios` 或 `android` 的嵌套源码文件夹。它还会通过应用声明的依赖（包括其 import 和 browser 入口）跟踪导入和重新导出；它不扫描无关的已安装包。根目录下的构建输出仍然排除在外。',
    'The build warns when a header has no name requested by those sources. An import constructed dynamically from variables cannot be discovered by the scan; import its required functions explicitly or bind the header whole.':
        '如果这些源码没有从某个头文件请求任何名称，构建会发出警告。扫描无法发现由变量动态构造的导入；请显式导入所需的函数，或整体绑定该头文件。',
    '10. Macros, variadic functions and mutable globals bind when the app imports them by name':
        '10. 宏、可变参数函数和可变的全局变量在应用按名称导入时绑定',
    'SWIG binds none of these; crossbind binds the ones the app names in an `import { … }` from the header, also when another import takes the header whole. `import * as` reaches none of them.':
        'SWIG 不绑定其中任何一种；crossbind 会绑定应用在从头文件导入的 `import { … }` 中写出名称的那些，即使另一个导入整体获取了该头文件也是如此。`import * as` 无法导入其中任何一个。',
    "A function-like macro that calls one function the header binds, passing each of its parameters whole (in parentheses or through a cast too), binds as a function taking that function's parameter types at those places: `deflateInit2(strm, level, method, windowBits, memLevel, strategy)` takes what `deflateInit2_` takes for them, and `deflateInit2_` binds too. A macro whose body is any other expression, or that calls a builtin, a type, another function-like macro or an overloaded function, stays unbound, and the build prints a line for it.":
        '调用头文件所绑定的某一个函数、并把自己的每个参数原样传入（也可以带括号或经过类型转换）的函数式宏，会被绑定为一个函数，在这些位置上接受该函数的参数类型：`deflateInit2(strm, level, method, windowBits, memLevel, strategy)` 在这些位置上接受 `deflateInit2_` 所接受的类型，`deflateInit2_` 本身也会被绑定。宏体是其他任何表达式，或者调用了内置函数、类型、另一个函数式宏或重载函数的宏，不会被绑定，构建时会为它输出一行提示。',
    "A macro naming a function the header binds (`#define iconv_open libiconv_open`) binds that function under the macro's name.":
        '指向头文件所绑定的某个函数的宏（`#define iconv_open libiconv_open`）会以宏的名称绑定该函数。',
    'A variadic function takes its fixed parameters as declared and each extra argument by its JavaScript type, up to six of them. A function taking a `va_list` stays unbound.':
        '可变参数函数按声明接受固定参数，并按 JavaScript 类型接受每个额外参数，最多六个。接受 `va_list` 的函数不会被绑定。',
    'Extra argument': '额外参数',
    'Passed as': '传递方式',
    'an integer Number, a boolean or an enum member': '整数 Number、布尔值或枚举成员',
    'a fractional Number, or `vaDouble(x)`': '小数 Number，或 `vaDouble(x)`',
    'a BigInt': 'BigInt',
    'a string': '字符串',
    '`const char *` to a copy that lives for the call': '指向只在调用期间有效的副本的 `const char *`',
    'a handle, or `null`': '句柄，或 `null`',
    'its pointer, or `NULL`': '它的指针，或 `NULL`',
    '`vaDouble`, which the module exports beside the function, marks a double whose value is a whole number: `TIFFSetField(tif, TIFFTAG_XRESOLUTION, vaDouble(72))`. A `float` is read as a `double`, as C promotes it. A `long` is 32 bits on wasm32 and Windows, so a larger integer takes a BigInt, which passes its 64 bits whether the function reads them signed or not. Each variadic function adds about 25 KB to a wasm module.':
        '`vaDouble` 由模块在该函数旁边导出，用于标记值为整数的 double：`TIFFSetField(tif, TIFFTAG_XRESOLUTION, vaDouble(72))`。`float` 会作为 `double` 读取，因为 C 会对它进行提升。`long` 在 wasm32 和 Windows 上是 32 位，因此更大的整数要用 BigInt，无论函数按有符号还是无符号读取，BigInt 都会传递完整的 64 位。每个可变参数函数会让 wasm 模块增加约 25 KB。',
    'A global that is not `const` arrives as a handle to its storage: read and write it with `readNumberAt` and `writeNumberAt`, or `readPointerAt` and `writePointerAt` for a pointer, and keep a handle written into it alive while C uses it.':
        '非 `const` 的全局变量会以指向其存储空间的句柄到达：用 `readNumberAt` 和 `writeNumberAt` 读写它，如果是指针则用 `readPointerAt` 和 `writePointerAt`；写入其中的句柄在 C 使用期间要保持存活。',
    "The parameters and results of these bindings are numbers, enums, booleans, strings (`const char *`) and pointers; a function taking or returning another type throws when called. An integer out of its parameter's range, a BigInt included, throws instead of wrapping. A string argument is a copy that lives for the call, as in rule 1, so a pointer the function returns into it is not valid afterwards.":
        '这些绑定的参数和结果是数字、枚举、布尔值、字符串（`const char *`）和指针；接受或返回其他类型的函数在调用时会抛出异常。超出参数范围的整数（包括 BigInt）会抛出异常，而不是回绕。字符串参数是只在调用期间有效的副本，与规则 1 相同，因此函数返回的指向它内部的指针在调用之后就不再有效。',
    '11. Overloads are told apart by their number of arguments': '11. 重载按参数个数区分',
    'A call reaches the overload that takes as many arguments as it passes, whatever their types. Of the overloads with the same number of parameters the first one declared binds, and the build prints a line for each of the others:':
        '无论参数类型如何，调用会匹配到参数个数与传入个数相同的那个重载。在参数个数相同的重载中，只绑定先声明的那个，构建时会为其他每一个输出一行提示：',
    'That goes for functions, methods, static methods and constructors. A call meant for an overload that was left out reaches the bound one and fails on its argument with a `TypeError`: `describe(\'seven\')` throws `int takes a number, got "seven"` in a release wasm build, and `Cannot convert "seven" to int` in a debug one and in a Node-API addon. Give that overload another name, in the header or in a wrapper.':
        '这适用于函数、方法、静态方法和构造函数。本想调用被略过的重载的调用，会到达已绑定的那个，并因参数而以 `TypeError` 失败：`describe(\'seven\')` 在发布版 wasm 构建中会抛出 `int takes a number, got "seven"`，在调试版构建和 Node-API 插件中则抛出 `Cannot convert "seven" to int`。请在头文件中或包装器中给那个重载换个名称。',
    'Advanced: JSPI flag (experimental)': '进阶：JSPI 标志（实验性）',
    'The Emscripten `-sJSPI` flag enables JavaScript Promise Integration, which lets C++ code call into JS-promising code synchronously (the C++ stack suspends on `await`). The living demos are `e2e/backend-nodejs` and `e2e/backend-nodejs-multithread` (Node), where `CurlProbe.run_JSPI` runs curl transfers against a local server.':
        'Emscripten 的 `-sJSPI` 标志会启用 JavaScript Promise Integration，它让 C++ 代码可以同步调用返回 Promise 的 JS 代码（C++ 栈会在 `await` 处挂起）。实际可运行的示例是 `e2e/backend-nodejs` 和 `e2e/backend-nodejs-multithread`（Node），其中 `CurlProbe.run_JSPI` 会针对本地服务器运行 curl 传输。',
    "You'd opt in via `targetSpecs[].specs.binary.emccFlags` in `crossbind.config.js`:":
        '可以通过 `crossbind.config.js` 中的 `targetSpecs[].specs.binary.emccFlags` 选择启用：',
    'Naming rule: _JSPI suffix': '命名规则：_JSPI 后缀',
    'Once `-sJSPI` is enabled, **any C++ method or function that should be JSPI-wrapped must end with `_JSPI`**. The crossbind auto-binder detects the suffix and emits `emscripten::async()` on the binding so the call returns a `Promise` on the JS side and the C++ stack can suspend mid-execution.':
        '启用 `-sJSPI` 后，**任何需要用 JSPI 包装的 C++ 方法或函数，名称都必须以 `_JSPI` 结尾**。crossbind 的自动绑定器会检测这个后缀，并在绑定上生成 `emscripten::async()`，这样调用在 JS 端会返回 `Promise`，C++ 栈也可以在执行中途挂起。',
    'The auto-generated bridge becomes:': '自动生成的桥接层变为：',
    'Every async registration is guarded behind `CROSSBIND_JSPI`, which crossbind defines only for targets whose `emccFlags` include `-sJSPI`. One bridge file serves every target of a package, so on a target **without** the flag a `_JSPI` binding is simply absent on the JS side, and the build logs `_JSPI bindings skipped: this target links without -sJSPI`, instead of aborting emsdk DEBUG builds at embind registration time ("Async bindings are only supported with JSPI").':
        '每个异步注册都由 `CROSSBIND_JSPI` 保护，crossbind 只为 `emccFlags` 包含 `-sJSPI` 的目标定义它。一个包的所有目标共用一个桥接层文件，因此在**没有**该标志的目标上，`_JSPI` 绑定在 JS 端根本不存在，构建会记录 `_JSPI bindings skipped: this target links without -sJSPI`，而不是在 embind 注册时中止 emsdk 的 DEBUG 构建（“Async bindings are only supported with JSPI”）。',
    'On the JS side, call the function with the suffix preserved and `await` it:': '在 JS 端，保留后缀调用该函数，并 `await` 它：',
    'If you forget the suffix, the binding stays synchronous; calls into JS promises from inside that C++ function will then crash with `Cannot suspend without JSPI` at runtime.':
        '如果忘了加后缀，绑定会保持同步；之后在该 C++ 函数内部调用 JS Promise 时，会在运行时以 `Cannot suspend without JSPI` 崩溃。',
    "A module runs its `_JSPI` calls one at a time: a call made while another is pending starts once that one settles. Suspended calls share the module's C stack, so two that resumed out of order would overwrite each other's frames. A `_JSPI` call that a callback of another one starts therefore waits for the outer call to end, and the outer call must not wait for it.":
        '模块一次只运行一个 `_JSPI` 调用：在另一个调用尚未完成时发出的调用，会等那个调用完成后才开始。被挂起的调用共用模块的 C 栈，如果两个调用以错乱的顺序恢复，就会覆盖彼此的栈帧。因此，由另一个调用的回调发起的 `_JSPI` 调用会等待外层调用结束，而外层调用不能等待它。',
    'Where JSPI actually works (verified against the playgrounds):': 'JSPI 实际可用的地方（已在演练场中验证）：',
    '**Node (st and mt)**: works; Node 24.20 and later, which crossbind requires, run JSPI by default, and Node 26 refuses the old `--experimental-wasm-jspi` flag.':
        '**Node（st 和 mt）：**可用；crossbind 要求的 Node 24.20 及更高版本默认运行 JSPI，Node 26 会拒绝旧的 `--experimental-wasm-jspi` 标志。',
    '**Browser, st runtime**: Chromium only. Firefox and WebKit ship no `WebAssembly.Suspending`, and a glue linked with `-sJSPI` refuses to boot there even if nothing ever suspends.':
        '**浏览器，st 运行时：**仅限 Chromium。Firefox 和 WebKit 没有提供 `WebAssembly.Suspending`，用 `-sJSPI` 链接的胶水代码在那里即使从不挂起也会拒绝启动。',
    '**Browser, mt (pthreads) runtime**: do NOT combine with `-sJSPI`. The pthread mailbox enters wasm outside a promising export, so Chromium throws `SuspendError: trying to suspend without WebAssembly.promising` at boot. The mt web playgrounds deliberately carry no JSPI flag for this reason.':
        '**浏览器，mt（pthreads）运行时：**不要与 `-sJSPI` 组合使用。pthread 的邮箱（mailbox）在 promising 导出之外进入 wasm，因此 Chromium 会在启动时抛出 `SuspendError: trying to suspend without WebAssembly.promising`。出于这个原因，mt 的 Web 演练场特意不带 JSPI 标志。',
    "Use cases: callbacks into JS that fetch network data, awaiting JS promises mid-C++. Don't enable it unless you specifically need synchronous cross-boundary `await`. See [Performance and size](/guide/performance/#overrides) for what is safe to override.":
        '使用场景：调用 JS 中获取网络数据的回调，在 C++ 中途等待 JS Promise。除非确实需要跨边界的同步 `await`，否则不要启用它。哪些设置可以安全地覆盖，参见[性能与体积](/guide/performance/#overrides)。',
};
