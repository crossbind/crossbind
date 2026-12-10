// The guide's "C++" page (src/guide/pages/cpp.js) in Chinese (China), keyed by its English.
export default {
    'C++': 'C++',
    'The subset of C++ that binds automatically, the type table, and how to wrap the rest.':
        '可以自动绑定的 C++ 子集、类型对照表，以及如何封装其余部分。',
    'There are no binding macros to write: the generator reads your header and writes the bridge. It handles a subset of C++. Inside it everything binds; outside it, wrap the API in something that does.':
        '无需编写任何绑定宏：生成器读取你的头文件并生成桥接层。它支持 C++ 的一个子集。子集之内的一切都能绑定；子集之外的部分，请用能绑定的东西把 API 封装起来。',
    'The rules': '规则',
    'The public surface belongs in the header': '公开接口要放在头文件中',
    'The binder reads only headers: a class defined only in the `.cpp`, an anonymous namespace around the API or a file-scope `static` function is invisible to it. Public members bind; private ones do not.':
        '绑定器只读取头文件：只在 `.cpp` 中定义的类、包裹 API 的匿名命名空间，或文件作用域的 `static` 函数，它都看不到。public 成员会被绑定，private 成员不会。',
    'A class binds with its first base': '类只随第一个基类绑定',
    'Single-base inheritance works, `virtual` methods included. A class with several bases still binds, but with its first base only: the members of the others are missing in JavaScript, and the object is not accepted where another base is expected. For such a member, give the class a method of its own that calls it, or use composition.':
        '单继承可以正常工作，包括 `virtual` 方法。有多个基类的类仍然可以绑定，但只带上第一个基类：其他基类的成员在 JavaScript 中不存在，在需要其他基类的地方也不接受该对象。对于这样的成员，请给这个类添加一个自己的方法来调用它，或者改用组合。',
    'Templates bind through a plain class or function': '模板通过普通的类或函数绑定',
    'A template does not bind, and an explicit instantiation or an alias does not change that. Put a plain class or function over the instantiation you want in JavaScript:':
        '模板本身不会被绑定，显式实例化或别名也改变不了这一点。请在你想在 JavaScript 中使用的实例化之上，套一个普通的类或函数：',
    'To bind `Buffer<int>` itself under a name, register it by hand: [the escape hatch](#escape).':
        '要以某个名称绑定 `Buffer<int>` 本身，请手动注册它：参见[应急方案](#escape)。',
    'Overloads differ by argument count': '重载按参数个数区分',
    'A call reaches the overload that takes as many arguments as it passes. Of two overloads with the same count the first one declared binds, and the build prints `embind cannot bind another overload of …, ignored.` for the other: give it another name.':
        '调用会匹配到参数个数与传入个数相同的那个重载。如果两个重载的参数个数相同，则只绑定先声明的那个，构建时会为另一个输出 `embind cannot bind another overload of …, ignored.`：请给它换个名称。',
    'Fields are properties': '字段即属性',
    'Public fields of numbers, `bool` and `std::string`, in a class or a C struct, read and write as properties. Fields of vector, `shared_ptr` or class type need accessor methods, and arrays are not bound.':
        '类或 C 结构体中数字、`bool` 和 `std::string` 类型的 public 字段，可以作为属性读写。vector、`shared_ptr` 或类类型的字段需要访问器方法，数组则不会被绑定。',
    'Three static names are taken': '三个静态名称已被占用',
    'A JavaScript class is a function, which already has `length`, `name` and `prototype`. A static method with one of those names is skipped, and the build says so: `Static method length cannot become a property of a JavaScript class, skipped.` Give it another name in a wrapper.':
        'JavaScript 类是一个函数，它本身已经有 `length`、`name` 和 `prototype`。与这些名称同名的静态方法会被跳过，构建也会给出提示：`Static method length cannot become a property of a JavaScript class, skipped.` 请在封装中给它另起一个名称。',
    'unique_ptr parameters': 'unique_ptr 参数',
    'A function may return a `std::unique_ptr`: JavaScript gets the object and owns it. A function, method or constructor that takes one is left out, and the build prints a line for it: the call would destroy the object the JavaScript handle still holds. Take a reference, or a `std::shared_ptr` when C++ keeps the object.':
        '函数可以返回 `std::unique_ptr`：JavaScript 得到该对象并拥有它。接受它作为参数的函数、方法或构造函数会被略过，构建时会为它输出一行提示：因为这样的调用会销毁 JavaScript 句柄仍在持有的对象。请改为接受引用；如果 C++ 要保留该对象，则接受 `std::shared_ptr`。',
    'Primitive types': '基本类型',
    JavaScript: 'JavaScript',
    '`true` / `false`': '`true` / `false`',
    '`char`, `short`, `int` and unsigned forms': '`char`、`short`、`int` 及其无符号形式',
    'a `char` parameter also takes a one-character string': '`char` 参数也接受单字符的字符串',
    'takes a `BigInt` or a safe-integer `Number`': '接受 `BigInt` 或安全整数范围内的 `Number`',
    '`Number` on wasm32, `BigInt` on React Native': '在 wasm32 上为 `Number`，在 React Native 上为 `BigInt`',
    'see [pointers](#pointers)': '参见[指针](#pointers)',
    'the value, or `null` when empty; a parameter also takes `undefined`': '值本身，为空时为 `null`；作为参数时也接受 `undefined`',
    "C++17; may be left out as a function's last argument. `T` is a type a [vector](#containers) holds":
        'C++17；作为函数的最后一个参数时可以省略。`T` 是 [vector](#containers) 可容纳的类型',
    anything: '任意值',
    'the untyped escape hatch': '无类型的应急方案',
    'An argument of the wrong type throws a `TypeError` instead of crossing as 0. An enum parameter takes a member of the enum or its number.':
        '类型错误的参数会抛出 `TypeError`，而不是以 0 的形式传过去。枚举参数接受该枚举的成员或其数值。',
    'Vectors, maps and enums': 'vector、map 和枚举',
    'Vectors bind under generated names: `VectorChar`, `VectorUChar`, `VectorShort`, `VectorInt`, `VectorInt64`, `VectorFloat`, `VectorDouble` and `VectorString`. A vector of objects is a `std::vector<std::shared_ptr<MyClass>>`, which becomes `VectorMyClass`; a vector of a class by value does not bind.':
        'vector 以生成的名称绑定：`VectorChar`、`VectorUChar`、`VectorShort`、`VectorInt`、`VectorInt64`、`VectorFloat`、`VectorDouble` 和 `VectorString`。对象的 vector 写作 `std::vector<std::shared_ptr<MyClass>>`，会变成 `VectorMyClass`；按值存放类的 vector 无法绑定。',
    'To work with plain arrays, convert with two module helpers:': '要使用普通数组，请用模块提供的两个辅助函数进行转换：',
    'Maps bind the same way (`MapIntInt`, `MapStringString`, `MapStringInt`, `MapIntString`). Enums, `enum` and `enum class` alike, arrive as objects keyed by their member names.':
        'map 的绑定方式相同（`MapIntInt`、`MapStringString`、`MapStringInt`、`MapIntString`）。枚举（无论 `enum` 还是 `enum class`）会以按成员名称为键的对象形式出现。',
    'A function over another type (`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map`, `std::variant`, a vector of `bool` or of vectors) still binds, and throws when called: `Cannot call … due to unbound types`. Return a struct or one of the containers above, or register the type [by hand](#escape).':
        '使用其他类型（`std::pair`、`std::tuple`、`std::array`、`std::set`、`std::unordered_map`、`std::variant`、`bool` 的 vector 或 vector 的 vector）的函数仍会被绑定，但调用时会抛出：`Cannot call … due to unbound types`。请返回结构体或上述容器之一，或者[手动](#escape)注册该类型。',
    'Worker mode returns arrays': 'worker 模式返回数组',
    'In worker mode a returned `std::vector` arrives as a plain array instead of a vector. `m.toArray()` takes both, so code that uses it works either way.':
        '在 worker 模式下，返回的 `std::vector` 会以普通数组而不是 vector 的形式到达。`m.toArray()` 两者都接受，所以使用它的代码在两种情况下都能工作。',
    Pointers: '指针',
    'Raw pointers bind. What cannot become an object crosses as a handle: an opaque `NativePointer` that holds the address and owns what crossbind allocated for it.':
        '裸指针可以绑定。无法成为对象的内容会以句柄的形式传递：一个不透明的 `NativePointer`，它保存地址，并拥有 crossbind 为它分配的内存。',
    '`const char *` parameter': '`const char *` 参数',
    'a string, a handle or `null`': '字符串、句柄或 `null`',
    '`const char *` return': '`const char *` 返回值',
    'a string or `null`': '字符串或 `null`',
    '`char *`, `void *`, `T **`, pointers to numbers': '`char *`、`void *`、`T **`、指向数字的指针',
    'a handle': '句柄',
    '`T *` to a class or struct the header binds': '指向头文件所绑定的类或结构体的 `T *`',
    'an instance': '实例',
    '`T *` to a type the header only declares (`sqlite3`, `PJ`)': '指向头文件仅声明的类型（`sqlite3`、`PJ`）的 `T *`',
    '`int &`, `double &`, `std::string &` out-parameters': '`int &`、`double &`、`std::string &` 输出参数',
    'a handle from `allocPointer` or `allocString`, read back afterwards':
        '来自 `allocPointer` 或 `allocString` 的句柄，调用后再读回',
    'function pointer': '函数指针',
    'a JavaScript function, a handle or `null`': 'JavaScript 函数、句柄或 `null`',
    'Every module that binds a pointer also exports helpers to make and read handles: `cstring` and `readCString`, `allocBuffer` and `allocPointer` (zero-filled), `allocString` and `readString`, `readNumberAt` and `writeNumberAt`, `readPointerAt` and `writePointerAt`, `readBuffer` (a `Uint8Array` copy) and `writeBuffer`, and `releaseCallback`.':
        '每个绑定了指针的模块还会导出用于创建和读取句柄的辅助函数：`cstring` 和 `readCString`，`allocBuffer` 和 `allocPointer`（以零填充），`allocString` 和 `readString`，`readNumberAt` 和 `writeNumberAt`，`readPointerAt` 和 `writePointerAt`，`readBuffer`（返回 `Uint8Array` 副本）和 `writeBuffer`，以及 `releaseCallback`。',
    "Only `const char *` converts to a string. A `char *` result is memory the library hands over: it stays a handle you read and then free the library's way. A string passed for a `const char *` lives only for the call; if C keeps the pointer, pass a `cstring` handle and keep it until C is done.":
        '只有 `const char *` 会转换为字符串。`char *` 结果是库交给你的内存：它保持为句柄，你读取之后要按该库的方式释放。为 `const char *` 传入的字符串只在调用期间有效；如果 C 会保留这个指针，请传入 `cstring` 句柄，并一直保留到 C 用完为止。',
    'A JavaScript function passed for a function pointer holds a slot in the module until `releaseCallback(fn)` frees it. With `useWorker: true`, handles are proxies and JavaScript functions cannot cross into the worker.':
        '作为函数指针传入的 JavaScript 函数会占用模块中的一个槽位，直到 `releaseCallback(fn)` 将其释放。使用 `useWorker: true` 时，句柄是代理对象，JavaScript 函数无法传入 worker。',
    'Constants and macros': '常量与宏',
    'A `#define` with a number, character, string or boolean value, and a `const` or `constexpr` global of those types, bind as module constants. Only the names you import bind, so thousands of macros cost nothing until you use one:':
        '值为数字、字符、字符串或布尔值的 `#define`，以及这些类型的 `const` 或 `constexpr` 全局变量，都会绑定为模块常量。只有你导入的名称才会被绑定，因此成千上万个宏在你用到之前都不占任何开销：',
    'A function-like macro that calls one bound function, a macro that renames one, a variadic function and a mutable global bind as well, but only when you name them in an `import { ... }`; `import * as` reaches none of them. Details: [C++ types](/reference/bindings/cpp/).':
        '调用一个已绑定函数的函数式宏、给一个函数改名的宏、可变参数函数和可变的全局变量也能绑定，但前提是你在 `import { ... }` 中写出它们的名称；`import * as` 无法导入其中任何一个。详情见 [C++ 类型](/reference/bindings/cpp/)。',
    'What a library header binds': '库的头文件会绑定什么',
    "Your own headers bind every function and class. A dependency's header (one of crossbind's [libraries](/guide/prebuilt-libraries/) or a [ConanCenter](/guide/conan/) package) binds its enums, the functions you import and the classes they reach, with their bases. What nothing you import reaches is left out, and so is the library code only it uses.":
        '你自己的头文件会绑定所有函数和类。依赖的头文件（crossbind 的[库](/guide/prebuilt-libraries/)或 [ConanCenter](/guide/conan/) 包）会绑定它的枚举、你导入的函数及其涉及的类（连同基类）。你导入的内容都没有涉及的部分会被略过，只被这些部分使用的库代码也一样。',
    "`import * as`, `import()`, `require`, a bare `import 'x.h'` and an import of `initNative` alone bind the whole header. Otherwise a function you call through the module object (`m.GDALVersionInfo()`) still needs a named import; without one the call fails with `m.GDALVersionInfo is not a function`. Dev servers bind a newly imported function when you save the file.":
        "`import * as`、`import()`、`require`、单独的 `import 'x.h'` 以及只导入 `initNative`，都会绑定整个头文件。除此之外，通过模块对象调用的函数（`m.GDALVersionInfo()`）仍需要具名导入；否则调用会以 `m.GDALVersionInfo is not a function` 失败。开发服务器会在你保存文件时绑定新导入的函数。",
    Exceptions: '异常',
    'Report a failure by throwing in C++ and catching in JavaScript, rather than with status codes or out-parameters.':
        '报告失败时，请在 C++ 中抛出异常并在 JavaScript 中捕获，而不是使用状态码或输出参数。',
    'On wasm the message is `"<type>: <what()>"`, with the halves also available as `e.cppType` and `e.cppMessage`. On React Native (JSI) and in a Node-API addon it is the plain `what()` text.':
        '在 wasm 上，消息为 `"<type>: <what()>"`，两部分也可分别通过 `e.cppType` 和 `e.cppMessage` 获取。在 React Native（JSI）和 Node-API 插件中，它就是 `what()` 的纯文本。',
    Memory: '内存',
    'A handle frees only what crossbind allocated for it. When objects are freed, and when to call `.delete()`: [Object lifetime](/guide/object-lifetime/).':
        '句柄只释放 crossbind 为它分配的内存。对象何时被释放、何时需要调用 `.delete()`，请参见[对象生命周期](/guide/object-lifetime/)。',
    'Wrapping what does not fit': '封装不适用的部分',
    'For a library full of templates, multiple inheritance or pointer-heavy calls, put a clean class in front of it. The wrapper binds; the upstream type stays inside it.':
        '对于充满模板、多重继承或大量指针调用的库，请在它前面放一个简洁的类。封装类会被绑定，上游类型则留在封装类内部。',
    'An app keeps its wrappers in `src/native`. A published package carries its own, so everyone who installs it gets them.':
        '应用把封装代码放在 `src/native` 中。发布的包会自带封装，所以安装它的每个人都能用上。',
    TypeScript: 'TypeScript',
    "Types for every header and Rust import are generated under `.crossbind/`. Setting them up, and `dts: 'promise'` for worker mode: [Runtime API](/reference/js/init-native/#types).":
        "每个头文件和 Rust 导入的类型都会生成在 `.crossbind/` 下。如何设置，以及 worker 模式下的 `dts: 'promise'`，请参见 [Runtime API](/reference/js/init-native/#types)。",
    'The escape hatch': '应急方案',
    'When neither the rules nor a wrapper fit, hand-write a SWIG interface file next to the header. It binds a template instance under a name, registers a container the generator does not cover, or adds a method a class lacks: see [Custom bindings](/guide/custom-bindings/).':
        '当规则和封装都不适用时，在头文件旁手写一个 SWIG 接口文件。它可以用一个名称绑定模板实例、注册生成器不支持的容器，或者为类添加它缺少的方法：参见[自定义绑定](/guide/custom-bindings/)。',
    Note: '备注',
};
