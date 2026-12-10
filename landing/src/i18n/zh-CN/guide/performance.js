// The guide's "Performance and size" page (src/guide/pages/performance.js) in Chinese (China), keyed by its English.
export default {
    'Performance and size': '性能与体积',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'crossbind 二进制文件中包含什么、构建的默认设置、可以安全修改的选项，以及如何测量速度。',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        '每次构建都只链接你的导入所涉及的内容，并使用生产环境的选项编译。大多数应用都不需要下面的任何设置，而且只有测量结果表明原生代码更快时，它才是更快的。',
    'What ends up in the binary': '什么会进入二进制文件',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        '库是静态链接的，因此只有绑定所涉及的部分才会发布出去。发布构建使用 `-O3` 编译；开发服务器提供的是调试构建，所以请在生产构建上测量体积和速度。',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        '绑定决定了哪些内容会被涉及。依赖的头文件中只有你导入的内容才会被绑定（[C++](/guide/cpp/#imports)），你导入的内容都不涉及的库代码则不会被包含进来：',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`、`import()`、`require` 和单独的 `import 'x.h'` 会绑定整个头文件。在本站的库演示中（2.0.0-beta.63），只绑定导入的函数让 wasm 缩小了：GEOS 47%，OpenSSL 40%，zlib 11%，GDAL 4%。",
    'Android ships libraries whole': 'Android 会完整发布库',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind 把 Android 库构建为共享库（`.so`），共享库会保留它导出的所有内容：在 Android 上，少导入一些函数只能精简绑定，而不能精简库本身。',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        '还有两样东西会增加发布的内容：你声明的[数据文件](/guide/data-files/)，以及 `export.wholeArchive: true`，它会完整链接每个归档（用于其成员通过静态初始化器自行注册的库）。',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        '[应用](/guide/apps/)中不附带浏览器引擎。示例应用在 arm64 Mac 上为 6.7 MB，压缩后为 1.8 MB，其中 6 MB 是 Hermes，即运行绑定的 JavaScript 引擎；在 M 系列 Mac 上，它在启动 0.34 秒后显示第一个原生计算结果。它的 Windows 可执行文件在 x64 上为 4.6 MB，iOS 应用为 4.7 MB，包含两种 ABI 的 Android 发布版 APK 为 14.8 MB，而 Google Play 只会分发其中一种。去掉普通应用的所有默认扩展后，在 macOS 上节省了 12.82 MB 中的 0.22 MB，在 Linux 上节省了 5.20 MB 中的 0.23 MB。',
    'Speed: measure, do not assume': '速度：要测量，不要假设',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        '原生代码并不会自动比 JavaScript 更快。每次调用都要转换参数和结果，对于小函数来说，这部分开销可能比函数本身的工作还大。一次调用的开销取决于跨越边界的是什么。以下是在 M 系列 Mac 上的 Node.js 中测得的数据：',
    Call: '调用',
    wasm: 'wasm',
    'Node-API addon': 'Node-API 插件',
    'returns a short `std::string`': '返回短 `std::string`',
    'about 160 ns': '约 160 ns',
    'about 70 ns': '约 70 ns',
    'takes a short `std::string`': '接受短 `std::string`',
    'about 155 ns': '约 155 ns',
    'about 85 ns': '约 85 ns',
    'takes a `const char*`': '接受 `const char*`',
    'about 0.33 µs': '约 0.33 µs',
    'about 1.2 µs': '约 1.2 µs',
    'calls back into JavaScript': '回调 JavaScript',
    'about 0.5 µs': '约 0.5 µs',
    'about 2.1 µs': '约 2.1 µs',
    'Compute-bound runs went either way. Before moving work to native code:': '计算密集型的测试结果则互有胜负。在把工作移到原生代码之前：',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**用真实的工作负载做基准测试**，在生产构建上使用有代表性的输入，与你原本会发布的 JavaScript 进行比较。',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**把循环留在原生端。**一次运行整个处理流程的调用只跨越边界一次；而逐个元素调用，每次都要跨越边界。',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**把 worker 的往返也算进去。**在浏览器中，`useWorker` 默认开启，因此每次调用还包括一次发往模块 worker 再返回的消息传递（[Runtime API](/reference/js/init-native/#worker)）。',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**用浏览器的工具进行性能分析：**用性能（Performance）面板查看 JavaScript 和 wasm 所花的时间，用内存（Memory）面板查看堆，用 Lighthouse 查看下载情况，因为下载会计入页面的加载指标。',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        '要查看时间花在了哪里，浏览器的性能（Performance）面板会把一次运行分成 JavaScript 和 wasm 两部分，内存（Memory）面板则显示堆的分配情况。Lighthouse 会把 wasm 的下载计入页面的首次绘制。',
    'The defaults': '默认设置',
    'Every wasm build gets these. If the app works, leave them.': '每个 wasm 构建都会使用这些设置。如果应用运行正常，就不要改动它们。',
    'An `-O` flag of your own comes later and replaces it.': '你自己的 `-O` 选项会放在后面，从而替换它。',
    '`-O3` in release builds, none in debug': '发布构建使用 `-O3`，调试构建不使用',
    'On in every wasm build.': '在每个 wasm 构建中都开启。',
    'A C++ throw reaches JavaScript as an `Error`.': 'C++ 抛出的异常会以 `Error` 的形式到达 JavaScript。',
    "Starts at Emscripten's initial size and grows on demand.": '从 Emscripten 的初始大小开始，按需增长。',
    'A fixed size with no guard page.': '大小固定，没有保护页。',
    '64 KB, or 1 MB when the link includes Rust': '64 KB；链接中包含 Rust 时为 1 MB',
    'At most two pthread workers; asking for more aborts.': '最多两个 pthread worker；请求更多会导致中止。',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`，由 `Math.min(navigator.hardwareConcurrency || 1, 2)` 个 worker 组成的池，`PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': '出现 `Cannot enlarge function table` 时调大它。',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`、OPFS 和数据文件都依赖它们。',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '每个构建都使用 `FORCE_FILESYSTEM=1`，浏览器和 Node.js 构建使用 `WASMFS`',
    'The module runs under a strict Content Security Policy.': '模块可以在严格的内容安全策略（CSP）下运行。',
    'Strings crossing the boundary need it in Firefox and WebKit.': '在 Firefox 和 WebKit 中，跨越边界的字符串需要它。',
    'Safe overrides': '安全的覆盖设置',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Emscripten 选项写在 `targetSpecs` 条目的 `binary.emccFlags` 中。请按 `platform`、`arch`、`runtime`、`buildType` 或 `runtimeEnv` 筛选条目，让选项只作用于需要它的构建。',
    'Flags worth changing, and when:': '值得修改的选项，以及何时修改：',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        '启动时需要分配大量内存（例如模型或大型数据集），并且你在堆增长时看到了停顿。',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'C++ 使用了大型局部数组或深度递归。在发布构建中，溢出不会有任何提示：之后一些不相关的调用会以 `unreachable` 或 `memory access out of bounds` 失败。添加 `-sSTACK_OVERFLOW_CHECK=2` 可以找出出问题的函数。',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        '经测量，`mt` 构建在超过两个线程时仍能扩展。严格模式 1 会发出警告并扩大线程池，而不是中止。',
    'A run fails with `Cannot enlarge function table`.': '运行时以 `Cannot enlarge function table` 失败。',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "wasm32 的堆不能超过 4 GB。如需更多，请构建 `wasm64`：使用 `crossbind build -a wasm64`（普通构建会跳过它），或在打包工具插件中使用 `target: { arch: 'wasm64' }`。crossbind 设置的所有选项都列在[覆盖点](/reference/config/overrides/#defaults-reference)中。",
    'What to leave alone': '不要改动的部分',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '为了减小文件而使用 `-Os` 或 `-Oz`：`emccFlags` 中的 `-O` 选项会放在默认的 `-O3` 之后并替换它，以速度换取体积。在决定保留之前，请在你自己的二进制文件上测量两者：在 GDAL 演示中，`-Oz` 让 wasm 减小了 1.5%，让 brotli 传输的数据减小了 0.1%，因为这些库是预先编译好的，该选项只作用于链接阶段。',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        '为了让内存分配可预测而关闭 `ALLOW_MEMORY_GROWTH`：这样一来，第一次超出初始堆的分配就会因内存不足而失败，而不是让堆增长。',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        '为了并行而使用 32 个 pthread 的线程池：每个 pthread 都是一个 Web Worker，有自己的启动开销、运行时和栈（只有堆是共享的），所以只在测量表明工作能够扩展的范围内调大线程池。',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        '与默认设置冲突的选项：加载器、`m.FS`、OPFS 和数据文件依赖 `MODULARIZE`、`WASMFS` 和 `FORCE_FILESYSTEM`；严格 CSP 的页面依赖 `DYNAMIC_EXECUTION=0`；JavaScript 中的 C++ 错误依赖 `-fwasm-exceptions`（即使你自己的代码不抛出异常，标准库也会抛出）。',
    Apps: '应用',
};
