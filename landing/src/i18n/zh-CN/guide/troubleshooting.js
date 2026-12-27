// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Chinese (China), keyed by its English.
export default {
    Troubleshooting: '故障排除',
    'The errors people actually hit, and the standard fix for each.': '大家实际遇到的错误，以及每个错误的标准解决方法。',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        '大多数失败都有无需改动生成文件的标准解决方法。阅读错误信息，找出它所在的层（构建、链接、绑定、运行时或托管），然后采用该层所提供的最小修复。',
    'Build errors': '构建错误',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        '某个依赖还没有构建。构建整个依赖图（`npm install && npm run build`），或者先构建该依赖：只筛选构建一个包时，会跳过它的依赖。',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**缺少库。** `extensions` 中没有任何库提供该符号，或者它在该平台的包没有安装：用 `crossbind add` 添加它，对于项目默认不构建的平台加上 `-p`。',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**符号冲突。**两个库导出同一个名称时，在配方中用一个 `edits` 条目重命名其中一组，或者更换为该平台选择的库。',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        '依赖已经构建，但生成的 `.a` 文件名与预期不同。检查该包中的 `export.libName`，并确认文件存在于其 `dist/.../lib/` 下。',
    'CPU intrinsics that will not compile': '无法编译的 CPU 内建函数',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        '使用 `__asm__`、`CPL_CPUID` 或 `<immintrin.h>` 的上游代码在 wasm 中没有对应的实现。通过 `edits` 条目，用 `#ifdef __wasm__` 对它进行条件编译：',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        '多线程链接引入了一个未启用 atomics 构建的 Rust 归档，几乎总是某个 Rust 包的旧预编译文件。请重新构建该包的 wasm 输出（先运行 `rustup toolchain install nightly --component rust-src`），或者升级到 `mt` 预编译文件已启用 atomics 的版本。',
    'RuntimeError: index out of bounds during the build': '构建时出现 RuntimeError: index out of bounds',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "Emscripten 自身在链接时耗尽了内存。用 `linkFlags: ['-sINITIAL_MEMORY=512MB']` 调大内存。",
    'configure: error: cannot find … (an autotools library)': 'configure: error: cannot find …（autotools 库）',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        '包的 `configure` 构建找不到某个依赖的头文件或库。请列出该依赖，并通过 `getBuildParams` 传入它的文件夹，例如 `--with-x=${depPaths.x.header}`。请确认键是依赖的短名称：键不对时，CMake 和 configure 会悄无声息地回退到系统的头文件。',
    'Code signing fails on a build utility (iOS)': '构建工具的代码签名失败（iOS）',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        '上游项目会构建并签名它自己的工具，但没有开发者证书。对于 iOS 目标，请在配方的 `getBuildParams` 中返回 `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` 和 `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO`，libjpeg-turbo 的配方就是这样处理它的 SIMD 覆盖率工具的。',
    'Binding errors': '绑定错误',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        '函数已经绑定，但它的签名中有桥接层不认识的类型，所以调用会抛出异常。详见[绑定规则](/guide/cpp/#rules)：',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        '像 `Buffer<int>` 这样的模板实例化：在它外面包一个普通类。',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`、`std::tuple`、`std::array`、`std::set`、`std::unordered_map` 或 `std::variant`：改为返回结构体，或返回可以绑定的 [vector 和 map](/guide/cpp/#containers) 之一。',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        '按值保存类实例的 vector：改为返回 `std::vector<std::shared_ptr<MyClass>>`。',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': '该名称不在对象或模块中：',
    'A method of a second base class: a class binds with its first base only.': '第二个基类的方法：类只随第一个基类绑定。',
    'A template, or a method inherited from one.': '模板，或从模板继承来的方法。',
    'A private member or an operator.': '私有成员或运算符。',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        '只在 `.cpp` 中或匿名命名空间中声明的函数或类：公开接口必须位于头文件中。',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        '应用没有按名称导入的库头文件函数：参见[库的头文件会绑定什么](/guide/cpp/#imports)。',
    'An overload answers with an argument error': '重载函数报出参数错误',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        '重载是按参数个数区分的，因此参数个数相同的两个重载中，只有先声明的那个会被绑定，原本要调用另一个的调用会抛出 `TypeError`，例如 `int takes a number, got "…"`。构建会列出它舍弃的每个重载：请给它另起一个名称。',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        '两个注册在 JavaScript 中使用了同一个名称。所有语言都注册到同一个命名空间中，因此一个头文件中的 C++ `class Counter` 和一个 `.rs` 导入中的 Rust `pub struct Counter` 会发生冲突，页面在启动时就会停止。请重命名其中一方。另一个注册往往不在你预料的地方：请在每个导入的头文件、`.rs` 文件和 `cargo:` crate 中搜索消息里的名称。',
    'SWIG fails to generate a binding': 'SWIG 无法生成绑定',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        '`%feature` 错误或 `Unable to find …` 表示生成的接口与头文件不匹配：请按照[自定义绑定](/guide/custom-bindings/)中的说明自己编写 `.i` 文件。',
    'Runtime errors': '运行时错误',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        '多线程构建所在的托管服务器没有发送隔离标头。请添加 COOP/COEP；参见[线程与 worker](/guide/threads/#coop-coep)。',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        '在页面线程上挂载了 `/opfs/...`。请使用 `initNative({ useWorker: true })`。',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS 已关闭：这是 `st` 构建的默认设置，或者设置了 `fs: { opfs: false }`。用 `fs: { opfs: true }` 开启它，或改为写入 `/memfs/...` 下。',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'C++ 在不能等待的地方需要网络、`/opfs` 下的文件、定时器或 Promise：在属性中、在 `m.FS` 中，或在其他 C++ 通过 JavaScript 调用的 C++ 中。请把这项工作移到用 `await` 调用的函数或方法中；参见[会等待的 C++](/reference/bindings/cpp/#jspi)。',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        '它们被写在 `/memfs/` 下，只在会话期间存在。要保留它们，请在开启了 OPFS 的 worker 中把它们写到 `/opfs/<app>/` 下；参见[文件](/guide/files/)。',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'wasm 堆达到了上限。调大 `-sINITIAL_MEMORY` 或 `-sMAXIMUM_MEMORY`，或者以流式方式处理输入，而不是一次性全部保存在内存中。内存默认会增长，所以这通常意味着设计上一次保存了太多内容。',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        '违反了某条[绑定规则](/guide/cpp/#rules)，或者调用发生在 `initNative()` 完成之前。先检查规则，再检查顺序。',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "在 worker 模式下，构造返回的是 Promise。请写成 `const c = await new X(...)`，并设置 `dts: 'promise'`。用 [`-sJSPI`](/reference/bindings/cpp/#jspi) 链接的模块处处都需要 `await`。",
    'Calls hang forever with useWorker: true': '使用 useWorker: true 时调用一直挂起',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        '要么 worker 根本没有启动（在网络（Network）面板中查看 worker 脚本），要么其中的 C++ 陷入了循环（源代码（Sources）面板会显示该 worker）。',
    'Cross-cutting symptoms': '跨层的症状',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**流式编译失败。**`wasm streaming compile failed` 意味着托管服务器以 `application/octet-stream` 而不是 `application/wasm` 提供 `.wasm`，或者混用了 `mt` 和 `st` 构建：切换之后请清理并重新构建。',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**构建成功但没有产出任何内容。**检查 `platforms` 和 `output` 是否选择了兼容的目标，以及命令行是否也选择了它。',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**热重载没有响应 C++ 的改动。**重启开发服务器，然后检查 `nativeDir` 指向哪里：插件监视的正是这些文件。',
    'When nothing above matches': '以上都不符合时',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        '检查[前提条件](/guide/quick-start/#prerequisites)：大多数奇怪的构建失败都是因为缺少某个工具。',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        '加上 `DEBUG=1` 重新运行 `crossbind` 命令：失败时会输出完整的错误、调用栈和原因链，其中通常会指出失败的步骤。',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        '缩小到最小的复现示例：一个只包含出错依赖的全新项目。',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        '在源码中搜索错误文本——错误信息足够独特，可以找到它们被抛出的位置。',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        '如果错误来自工具链本身，而不是你的配置或上游库，请提交 issue。',
};
