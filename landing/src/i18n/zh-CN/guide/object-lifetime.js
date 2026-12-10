// The guide's "Object lifetime" page (src/guide/pages/object-lifetime.js) in Chinese (China), keyed by its English.
export default {
    'Object lifetime': '对象生命周期',
    'When the C++ and Rust objects JavaScript holds are freed, when to free one yourself, and what stays for C++ to free.':
        'JavaScript 持有的 C++ 和 Rust 对象何时被释放、何时需要自己释放，以及哪些内容要留给 C++ 释放。',
    "An object crossbind hands to JavaScript is freed when the garbage collector reclaims its last handle, and `.delete()` frees it at once. Most objects need nothing more: call `.delete()` for the few that hold a lot of memory or a resource, and free what a library returns through a raw pointer with the library's own function.":
        'crossbind 交给 JavaScript 的对象会在垃圾回收器回收它的最后一个句柄时被释放，`.delete()` 则会立即释放它。大多数对象不需要再做什么：只需对少数占用大量内存或持有资源的对象调用 `.delete()`，并用库自己的函数释放库通过裸指针返回的内容。',
    'What the collector frees': '垃圾回收器释放的内容',
    'Where the runtime has `FinalizationRegistry` (browsers, on the page thread and in a worker; Node.js, in wasm and Node-API builds; React Native 0.88 and later), the collector frees:':
        '在提供 `FinalizationRegistry` 的运行环境中（浏览器的页面线程和 worker 中；Node.js 的 wasm 和 Node-API 构建中；React Native 0.88 及更高版本），垃圾回收器会释放：',
    'an instance of a C++ class made with `new`, which C++ holds through a `std::shared_ptr`;':
        '用 `new` 创建的 C++ 类实例，C++ 通过 `std::shared_ptr` 持有它；',
    'a value a function or a method returns, a struct, a class or a `std::vector`, which crosses as a copy;':
        '函数或方法返回的值（结构体、类或 `std::vector`），它们以副本的形式传递；',
    'a vector `toVector` builds, and an instance of a Rust struct made with `new`;':
        '`toVector` 构建的 vector，以及用 `new` 创建的 Rust 结构体实例；',
    "in worker mode, the worker's object behind each handle the main thread lets go of. A vector the worker returns arrives as a plain array, and its C++ copy is freed as it crosses.":
        '在 worker 模式下，主线程放弃的每个句柄背后的 worker 对象。worker 返回的 vector 会以普通数组的形式到达，它的 C++ 副本会在传递时被释放。',
    "The collector runs when it chooses, and it weighs only a handle's small JavaScript object, not the C++ memory behind it. Call `.delete()` on an object that holds a lot of memory or a resource, and on objects made in a loop; the handle cannot be used after it. On React Native before 0.88, whose Hermes engine has no `FinalizationRegistry`, `.delete()` is the only way to free an object.":
        '垃圾回收器在它自己选择的时机运行，而且只考虑句柄那个很小的 JavaScript 对象，不考虑它背后的 C++ 内存。对占用大量内存或持有资源的对象，以及在循环中创建的对象调用 `.delete()`；调用之后就不能再使用该句柄。在 0.88 之前的 React Native 上，其 Hermes 引擎没有 `FinalizationRegistry`，`.delete()` 是释放对象的唯一方式。',
    'What stays with C++': '留给 C++ 的内容',
    "An object a function returns through a raw pointer (`T *`): the instance points at it and frees nothing, and nor does a `NativePointer` handle for memory a library returns ([rule 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)). Free that memory with the library's own function. A handle does free what crossbind allocated for it (`allocBuffer`, `allocPointer`, `allocString`, `cstring`).":
        '函数通过裸指针（`T *`）返回的对象：实例指向它，但不释放任何内容；库返回的内存所对应的 `NativePointer` 句柄也是如此（[规则 1](/reference/bindings/cpp/#1-pointers-cross-as-handles-const-char-as-strings)）。请用库自己的函数释放这些内存。句柄确实会释放 crossbind 为它分配的内容（`allocBuffer`、`allocPointer`、`allocString`、`cstring`）。',
    'An object C++ keeps: a C++ function that stores an object it gets from JavaScript takes it as a `std::shared_ptr`, or the object goes when JavaScript lets go of it.':
        'C++ 保留的对象：存储从 JavaScript 获得的对象的 C++ 函数要以 `std::shared_ptr` 接收它，否则 JavaScript 放弃该对象时它就会被释放。',
    'The handle a mutable global arrives as ([rule 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)): the module keeps it while it runs, so letting go of it frees nothing.':
        '可变全局变量所对应的句柄（[规则 10](/reference/bindings/cpp/#10-macros-variadic-functions-and-mutable-globals-bind-when-the-app-imports-them-by-name)）：模块在运行期间会一直保留它，因此放弃它不会释放任何内容。',
    'Pointers into an object': '指向对象内部的指针',
    "A pointer a method or a field hands out can point into the object it came from: a raw pointer or a reference to an object that cannot be copied, a member behind a `std::unique_ptr`, the object itself from a fluent call, or a `NativePointer` into its memory. The pointer's handle keeps that object alive, so the object goes once nothing reaches either handle, and `.delete()` on the object's own handle frees it only after the pointer's handle goes too:":
        '方法或字段给出的指针可能指向它所来自的对象内部：指向不可复制对象的裸指针或引用、`std::unique_ptr` 背后的成员、链式调用返回的对象本身，或指向其内存的 `NativePointer`。指针的句柄会让该对象保持存活，因此只有在两个句柄都不再被引用时，对象才会被释放；对对象自己的句柄调用 `.delete()`，也要等指针的句柄被释放后才会释放对象：',
    'A pointer a free function or a static method returns keeps nothing alive: hold the object it points into for as long as you use the pointer.':
        '自由函数或静态方法返回的指针不会让任何对象保持存活：在使用该指针期间，请一直持有它所指向的对象。',
    'Files, sockets and other resources': '文件、套接字和其他资源',
    'A C++ class that wraps a file, a GPU buffer or a socket releases it in its destructor (RAII), so `.delete()` closes it at once:':
        '封装文件、GPU 缓冲区或套接字的 C++ 类会在析构函数中释放它（RAII），因此 `.delete()` 会立即关闭它：',
    'Reference cycles': '循环引用',
    "Handles follow JavaScript's rules. A handle of a C++ `shared_ptr` held by a closure that the same object keeps makes a cycle the collector does not break: capture no such handle in a long-lived closure, or break the cycle when you are done. The full rules of pointers and handles: [C++ types](/reference/bindings/cpp/).":
        '句柄遵循 JavaScript 的规则。如果 C++ `shared_ptr` 的句柄被一个闭包持有，而这个闭包又被同一个对象保留，就会形成垃圾回收器无法打破的循环：不要在长期存在的闭包中捕获这样的句柄，或在用完后打破循环。指针和句柄的完整规则：[C++ 类型](/reference/bindings/cpp/)。',
};
