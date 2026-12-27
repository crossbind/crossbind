// The reference's "Module" page (src/reference/pages/js/module.js) in Chinese (China), keyed by its English.
export default {
    Module: 'Module',
    'The object initNative resolves with: its bound names and its helpers.': 'initNative 解析得到的对象：其中已绑定的名称及其辅助函数。',
    'What `initNative()` resolves with: the bound functions and classes, and helpers to move data and files in and out.':
        '`initNative()` 解析得到的内容：已绑定的函数和类，以及用于传入和传出数据与文件的辅助函数。',
    'The promise of `initNative()` resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with these helpers. In a wasm build it is the Emscripten module.':
        '`initNative()` 的 Promise 会解析为模块：其中包括已绑定的类、函数、枚举和常量（与具名导入得到的值相同），以及这些辅助函数。在 wasm 构建中，它就是 Emscripten 模块。',
    Helpers: '辅助函数',
    'Returns a bound `std::vector` as an array. Every runtime.': '把已绑定的 `std::vector` 作为数组返回。适用于所有运行环境。',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        '把数组作为已绑定的 vector 返回；接受类本身或其名称。适用于所有运行环境。',
    'The Emscripten virtual file system, as `FS.mkdir` and `FS.writeFile`, in memory on the edge. Wasm builds only: browser, Node.js and edge. In an `st` build it does not reach `/opfs`, which C++ and the helpers below do.':
        'Emscripten 虚拟文件系统，例如 `FS.mkdir` 和 `FS.writeFile`，在边缘运行环境中位于内存中。仅限 wasm 构建：浏览器、Node.js 和边缘运行环境。在 `st` 构建中，它无法访问 `/opfs`，而 C++ 和下面的辅助函数可以。',
    'A file as a `Uint8Array`. Browser and Node.js wasm builds.': '以 `Uint8Array` 形式返回文件。适用于浏览器和 Node.js 的 wasm 构建。',
    'Every file under `start`, as `[{ path, size }]`. Browser and Node.js wasm builds.':
        '以 `[{ path, size }]` 形式返回 `start` 下的每个文件。适用于浏览器和 Node.js 的 wasm 构建。',
    "`'/opfs'` or `'/memfs'`, as the options say. Browser only.": "`'/opfs'` 或 `'/memfs'`，取决于选项。仅限浏览器。",
    'Checks a path, and moves it to `/memfs` where OPFS is not available. Browser only.':
        '检查路径，在 OPFS 不可用时把它移到 `/memfs`。仅限浏览器。',
    'Makes a new folder, `<start>/<app>/automounted/<random>`, with its parents, and returns its path. Browser only.':
        '创建一个新文件夹 `<start>/<app>/automounted/<random>`（连同其上层文件夹），并返回它的路径。仅限浏览器。',
    'Streams `File` objects, as an `<input type=file>` gives them, into the file system, under `parent` or else a `getRandomPath()`, and resolves with the path of each. Browser only; see [Files](/guide/files/).':
        '把 `File` 对象（例如 `<input type=file>` 给出的对象）以流的方式写入文件系统，放在 `parent` 下，没有时放在 `getRandomPath()` 下，并以每个文件的路径 resolve。仅限浏览器；参见[文件](/guide/files/)。',
    Calls: '调用',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        '当 C++ 接受 `std::vector` 时，在 worker 模式下，普通数组在每次调用中都会被转换。在其他情况下，只有函数和构造函数才会转换，所以传给方法时请使用 `toVector(...)`。',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/cpp/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        '绑定了指针的模块还会导出指针辅助函数（`cstring`、`allocBuffer`、`readBuffer` 等）；参见 [C++](/guide/cpp/#pointers)。每个头文件模块还会导出 `AllSymbols`，即已启动的模块本身；导入它会绑定该头文件的所有函数。',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/cpp/#exceptions).':
        '调用抛出的 C++ 异常会以 `Error` 的形式到达 JavaScript；参见[异常](/guide/cpp/#exceptions)。',
    'In [worker mode](/reference/js/init-native/#worker) the module is a proxy of the one in the worker, and so is each bound object. Every call returns a promise, even where the C++ is synchronous, and `toArray` takes a returned vector as on the page thread.':
        '在 [worker 模式](/reference/js/init-native/#worker)下，模块是 worker 中模块的代理，每个已绑定的对象也是如此。即使 C++ 是同步的，每个调用也都返回 Promise，`toArray` 则像在页面线程上那样接受返回的 vector。',
};
