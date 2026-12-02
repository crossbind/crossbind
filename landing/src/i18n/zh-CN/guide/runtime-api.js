// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in Chinese (China), keyed by its English.
export default {
    'Runtime API': 'Runtime API',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) 的完整说明：它从哪里来、它接受的每个选项，以及它解析得到的模块。',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` 会启动原生运行时，并解析为模块。每个生成的模块都会导出它，调用一次即可服务于应用的所有原生导入。它的选项都是运行时的选择：除了构建的 `env` 之外，`crossbind.config.js` 不会影响它。',
    'The 30-second model': '30 秒了解原理',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        '在构建时，`crossbind build`（或你的打包工具插件）会按照 `crossbind.config.js` 的设置编译原生代码。在运行时，你的应用调用一次 `initNative()`；它完成后，所有绑定都已就绪。',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        '在 Promise 完成之前，具名导入的值都是 `null`。在运行时启动之后导入的模块，会在加载后立即被绑定。',
    'Where it comes from': '它从哪里来',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        '使用打包工具插件时，可以从你已经导入的任何头文件、`.rs` 文件、`cargo:` crate 或 `conan:` 头文件中导入它：它们导出的都是同一个函数。第一次调用会启动运行时并绑定所有导入的模块。之后的调用会解析为同一个模块，并忽略传入的选项。',
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        '不使用打包工具时，从输出文件夹（`paths.output`，这里是 `dist`）导入构建好的加载器，并调用它的默认导出。Node.js 和边缘运行环境的构建还会为每个运行时生成一个 ES 模块，导出 `initNative` 和所有已绑定的名称：`node/wasm.mjs`、`node/napi.mjs` 和 `edge/wasm.mjs`。在普通页面上，用 `<script>` 标签加载浏览器加载器后，会定义全局的 `initNative`。',
    Options: '选项',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'wasm 的三种运行环境（浏览器、Node.js 和边缘）接受相同的选项，但默认值不同。运行环境会忽略它用不到的选项。',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        '浏览器：在 Web Worker 中运行模块，因此每次调用都会返回 Promise（[worker 模式](#worker)）。OPFS 需要它。',
    '`true` where `Worker` exists, as in every browser': '在存在 `Worker` 的环境中为 `true`（所有浏览器都是如此）',
    'Browser, worker mode: the script the worker starts from.': '浏览器，worker 模式：worker 启动时加载的脚本。',
    'the loader script': '加载器脚本',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        '浏览器：把源私有文件系统挂载到 `/opfs`，仅在 worker 内部。参见[文件](/guide/filesystem/)。',
    '`true` in an `mt` browser build, `false` in an `st` one': '在 `mt` 浏览器构建中为 `true`，在 `st` 构建中为 `false`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        '原生进程的环境变量，会合并覆盖构建中的环境变量。值中的 `_CROSSBIND_DATA_PATH_` 会变成数据文件夹。',
    "the build's `env`": '构建的 `env`',
    'Receives each line the C++ writes to stdout.': '接收 C++ 写入 stdout 的每一行。',
    '`console.debug` with a `wasm stdout:` prefix': '带 `wasm stdout:` 前缀的 `console.debug`',
    'Receives each line written to stderr.': '接收写入 stderr 的每一行。',
    '`console.error` with a `wasm stderr:` prefix': '带 `wasm stderr:` 前缀的 `console.error`',
    'Runs once the runtime is ready, before the promise resolves.': '在运行时就绪后、Promise 完成之前运行一次。',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        '实例化你已持有的模块，而不是去获取 `.wasm`。边缘运行环境需要它；`dist/edge/wasm.mjs` 会替你传入。',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        '加载器查找 `.wasm`、数据和 worker 文件的位置：一个 URL、一个根路径，或一个相对于页面的路径。',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        '打包工具的基础路径；在普通页面上为 `/`；在 Node.js 中为加载器所在的文件夹',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        '`path` 下的文件名。打包工具插件会自行设置它们，并忽略你的设置。',
    "the build's file names": '构建的文件名',
    'Function options do not cross into a worker': '函数类选项无法传入 worker',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        '使用 `useWorker: true` 时，`logHandler`、`errorHandler`、`onRuntimeInitialized` 和 `getWasmFunction` 都会被忽略：函数无法发送给 worker，所以 worker 会使用默认前缀输出日志。需要它们时，请传入 `useWorker: false`。',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:': 'Node-API 插件（在桌面平台上使用 `-e node`）接受三个选项：',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        '环境变量。在这里传入的值会替换进程自身的值；来自构建的值则永远不会替换。',
    'Where the addon is.': '插件所在的位置。',
    'next to the loader, or in its platform package': '加载器旁边，或其平台包中',
    'The data folder. It cannot change once the addon has started.': '数据文件夹。插件启动后就不能再更改。',
    '`data/` next to the loader': '加载器旁边的 `data/`',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        '在 React Native 上，`initNative()` 不接受任何选项；适用的是构建的 `env`。',
    'The module': '模块',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'Promise 会解析为模块：其中包括已绑定的类、函数、枚举和常量（与具名导入得到的值相同），以及以下辅助函数：',
    'Returns a bound `std::vector` as an array. Every runtime.': '把已绑定的 `std::vector` 作为数组返回。适用于所有运行环境。',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        '把数组作为已绑定的 vector 返回；接受类本身或其名称。适用于所有运行环境。',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'Emscripten 虚拟文件系统，在边缘运行环境中位于内存中。仅限 wasm 构建：浏览器、Node.js 和边缘运行环境。',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        '以 `Uint8Array` 形式返回文件；以 `[{ path, size }]` 形式返回递归列表。适用于浏览器和 Node.js 的 wasm 构建。',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'OPFS 和内存挂载，以及用户选择的文件；参见[文件](/guide/filesystem/)。仅限浏览器。',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        '当 C++ 接受 `std::vector` 时，在 worker 模式下，普通数组在每次调用中都会被转换。在其他情况下，只有函数和构造函数才会转换，所以传给方法时请使用 `toVector(...)`。',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        '绑定了指针的模块还会导出指针辅助函数（`cstring`、`allocBuffer`、`readBuffer` 等）；参见 [C++](/guide/bindings/#pointers)。每个头文件模块还会导出 `AllSymbols`，即已启动的模块本身；导入它会绑定该头文件的所有函数。',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        '调用抛出的 C++ 异常会以 `Error` 的形式到达 JavaScript；参见[异常](/guide/bindings/#exceptions)。',
    'Worker mode': 'Worker 模式',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        '在浏览器中，除非传入 `useWorker: false`，否则模块会在 Web Worker 中运行。这时，每次调用、每次 `new` 以及你读取的每个值（包括常量和字段）都会返回 Promise：',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': '调用返回',
    'the value': '值本身',
    'a promise of it': '该值的 Promise',
    '`new X(...)` returns': '`new X(...)` 返回',
    'the instance': '实例',
    'a promise: write `await new X(...)`': 'Promise：请写成 `await new X(...)`',
    'A returned `std::vector`': '返回的 `std::vector`',
    'a vector object': 'vector 对象',
    'a plain array': '普通数组',
    'A JavaScript function passed to C++': '传给 C++ 的 JavaScript 函数',
    works: '可以使用',
    'cannot cross into the worker': '无法传入 worker',
    'Function options of `initNative`': '`initNative` 的函数类选项',
    apply: '生效',
    ignored: '被忽略',
    'A path under `/opfs`': '`/opfs` 下的路径',
    throws: '抛出异常',
    'works while `fs.opfs` is on and the browser supports OPFS': '在 `fs.opfs` 开启且浏览器支持 OPFS 时可以使用',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "请在 `crossbind.config.js` 中设置 `dts: 'promise'`，让生成的类型也返回 Promise。",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()` 会停止 worker，它尚未响应的调用会以 `AbortError` 拒绝：页面就是这样停止仍在运行的调用的。下一次 `initNative()` 会启动一个新的 worker。',
    'Logging and environment': '日志与环境',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        '默认情况下，stdout 的每一行会输出到 `console.debug`，stderr 的每一行会输出到 `console.error`，前缀分别为 `wasm stdout:` 和 `wasm stderr:`。若要把它们发送到你自己的日志记录器，请让模块留在页面线程上：',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        '运行时 `env` 的值都是字符串，会合并覆盖构建在 `targetSpecs` 中声明的 `env`（[数据文件](/guide/assets/#env)）。值中的 `_CROSSBIND_DATA_PATH_` 会变成数据文件夹：在浏览器和边缘运行环境中为 `/crossbind`，在 Node.js 中为加载器旁边的 `data/`。',
    'Object lifetime': '对象生命周期',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        '当垃圾回收器回收 C++ 对象的句柄时，该对象就会被释放，而回收时机不受你控制。在浏览器、Node.js 以及 React Native 0.88 及更高版本中都是如此。`.delete()` 会立即释放对象：当对象持有文件、套接字或大量内存时，以及对于在循环中创建的对象，请调用它。在 React Native 0.88 之前的版本中，`.delete()` 是唯一的方式。',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        '库通过裸指针返回的对象或内存仍归库所有：请用库自己的函数释放它。',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        '在浏览器和 Node.js 的 wasm 构建中，`initNative.terminate()` 会丢弃模块（在 worker 模式下还会停止 worker），因此下一次 `initNative()` 会启动一个新模块。Node-API 插件无法卸载：下一次调用会解析为同一个模块，其原生状态保持不变。',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind 会在 `.crossbind/types/`、`.crossbind/rust-crates/types/` 和 `.crossbind/conan/types/` 下为每个原生导入生成声明。安装共享配置并继承一次即可（需要 TypeScript 5.5 或更高版本）：',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "对于 C++ 头文件，类会获得带类型的构造函数、字段和方法；其他名称为 `any`，`initNative` 返回 `Promise<unknown>`。在 worker 模式下，请设置 `dts: 'promise'`，让每个生成的返回类型都是 `Promise`。构造函数的类型仍是同步的，因为 TypeScript 没有异步构造函数：但仍请写成 `await new X()`。",
    'Common pitfalls': '常见陷阱',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '在 `crossbind.config.js` 中写 `useWorker: true` 不会有任何效果：运行时选项要传给 `initNative()`。',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '浏览器中出现 `x.method is not a function`，通常意味着某个 `new X()` 的 Promise 从未被 await。',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function`（在 worker 中则是 `crossbind: GDALVersionInfo is not bound in the native module`）：只通过模块对象访问的依赖头文件中的函数，也需要具名导入；参见[库的头文件会绑定什么](/guide/bindings/#imports)。',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        '从页面线程挂载 `/opfs/...` 会抛出异常；`fs.opfs` 关闭时，任何 `/opfs` 路径也都会抛出异常。',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` 在开发服务器中可以正常工作，但如果托管服务器不发送 COOP/COEP 标头，在生产环境中就会失败；参见[线程与 worker](/guide/threading/)。",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        '边缘运行环境没有 Web Worker：没有 `useWorker`，没有 OPFS，也没有 `mt`。',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        '完整参考：[init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) 和 [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md)。',
};
