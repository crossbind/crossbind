// The guide's "Rust" page (src/guide/pages/rust.js) in Chinese (China), keyed by its English.
export default {
    Rust: 'Rust',
    'Write Rust next to your C++ and import a .rs file from JavaScript, the way you import a header.':
        '在 C++ 旁编写 Rust，并像导入头文件一样从 JavaScript 导入 .rs 文件。',
    'Rust binds the way a C++ header does: `struct`s, `impl` blocks and `pub fn`s become classes and functions, with no macros or glue to write. Write the file next to your other native sources and import it.':
        'Rust 的绑定方式与 C++ 头文件相同：`struct`、`impl` 块和 `pub fn` 会变成类和函数，无需编写任何宏或胶水代码。把文件放在其他原生源码旁边，然后导入它。',
    Setup: '设置',
    'With the default Docker runner, builds for the web, Android, Linux and Windows need no Rust on your machine: cargo runs in the toolchain image. iOS and macOS builds run cargo on your Mac, as every build does under `RUNNER=LOCAL`, so those need `cargo` and the platform targets. Unchanged code does not rebuild.':
        '使用默认的 Docker 运行器时，为 Web、Android、Linux 和 Windows 构建无需在你的机器上安装 Rust：cargo 在工具链镜像中运行。iOS 和 macOS 构建会在你的 Mac 上运行 cargo（在 `RUNNER=LOCAL` 下，所有构建都是如此），因此需要 `cargo` 和对应平台的 target。未修改的代码不会重新构建。',
    'The binding layer is one dev dependency. The Vite, Rollup, Webpack and React Native plugins already bring it, so most projects have it:':
        '绑定层是一个开发依赖。Vite、Rollup、Webpack 和 React Native 插件已经自带它，所以大多数项目都已经有了：',
    'Two limits': '两个限制',
    "`platform: 'wasi'` skips Rust: there is no `wasm32-wasip3` Rust target yet. And under `RUNNER=LOCAL`, the wasm `mt` runtime needs a std built with atomics: with the pinned `rustc`, crossbind downloads one; with any other, it rebuilds std on nightly, which needs `rustup toolchain install nightly --component rust-src` once.":
        "`platform: 'wasi'` 会跳过 Rust：目前还没有 `wasm32-wasip3` 的 Rust target。另外，在 `RUNNER=LOCAL` 下，wasm 的 `mt` 运行时需要一个启用 atomics 构建的 std：使用固定版本的 `rustc` 时，crossbind 会下载一个；使用其他版本时，它会在 nightly 上重新构建 std，这需要先执行一次 `rustup toolchain install nightly --component rust-src`。",
    'Import a .rs file': '导入 .rs 文件',
    'Write Rust next to your C++ in `src/native` and import the file like a header:':
        '在 `src/native` 中把 Rust 写在你的 C++ 旁边，然后像导入头文件一样导入该文件：',
    "The bridge reads that file's public items. Crates the file uses go in `packages.cargo` in `crossbind.config.js`, the same map that lets you import a crate directly ([crates.io](/guide/crates-io/)):":
        '桥接层会读取该文件中的公开项。该文件用到的 crate 写在 `crossbind.config.js` 的 `packages.cargo` 中，也就是让你可以直接导入 crate 的同一个映射（[crates.io](/guide/crates-io/)）：',
    'What plain Rust maps to': '纯 Rust 映射到什么',
    JavaScript: 'JavaScript',
    '`struct` + `impl` methods': '`struct` + `impl` 方法',
    'class with methods (`Type::new` becomes the constructor)': '带方法的类（`Type::new` 成为构造函数）',
    '`&str` / `&String` parameters, `String` returns': '`&str` / `&String` 参数，`String` 返回值',
    strings: '字符串',
    '`i32` / `f64` / `bool`': '`i32` / `f64` / `bool`',
    'number / boolean': 'number / boolean',
    '`i64` / `u64`': '`i64` / `u64`',
    '`BigInt`, both directions': '`BigInt`，双向',
    '`null` / `undefined` ↔ `None`': '`null` / `undefined` ↔ `None`',
    '`Result<T, E>` returns': '`Result<T, E>` 返回值',
    'throws an `Error` on `Err`': '遇到 `Err` 时抛出 `Error`',
    'free `pub fn`': '独立的 `pub fn`',
    'plain exported function': '普通的导出函数',
    '`&OtherClass` parameters': '`&OtherClass` 参数',
    "pass the other class's instance": '传入另一个类的实例',
    'real JS values, deep-copied at the boundary': '真正的 JS 值，在边界处深拷贝',
    'shared ownership across several JS handles': '在多个 JS 句柄之间共享所有权',
    '`embind_rs::JsValue` / `JsFunction`': '`embind_rs::JsValue` / `JsFunction`',
    'live JS values by identity, and callbacks into JS': '按引用传递的 JS 值（保持同一对象），以及对 JS 的回调',
    'Slices, collections, serde types and `std::io` streams are in the [full table](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to). A function the bridge cannot carry, such as one with more than six parameters (seven for `new`), is left out.':
        '切片、集合、serde 类型和 `std::io` 流见[完整对照表](https://github.com/crossbind/crossbind/blob/main/docs/api/rust.md#what-plain-rust-maps-to)。桥接层无法承载的函数（例如参数超过六个的函数，`new` 为七个）会被略过。',
    'JsValue and JsFunction need a synchronous runtime': 'JsValue 和 JsFunction 需要同步运行时',
    'They work on React Native, in a Node.js addon, and in wasm `st` on the page thread (`useWorker: false` in a browser). Behind a worker, the browser default, use `serde_json::Value`: functions cannot cross and identity is lost.':
        '它们可在 React Native、Node.js 插件以及页面线程上的 wasm `st`（浏览器中的 `useWorker: false`）中使用。在 worker 之后（浏览器的默认方式），请使用 `serde_json::Value`：函数无法跨越边界，对象的同一性也会丢失。',
    "A panic reaches JavaScript as an `Error` with the panic message. Treat it as a crash: on wasm the instance is unusable afterwards, so start a fresh module. A wasm build that links Rust gets a 1 MiB stack instead of Emscripten's 64 KiB; for more, set `-sSTACK_SIZE` in `targetSpecs` `binary.emccFlags`.":
        'panic 会以带有 panic 消息的 `Error` 到达 JavaScript。请把它当作崩溃处理：在 wasm 上，实例此后将无法使用，因此请启动一个新模块。链接了 Rust 的 wasm 构建会获得 1 MiB 的栈，而不是 Emscripten 的 64 KiB；如需更大，请在 `targetSpecs` 的 `binary.emccFlags` 中设置 `-sSTACK_SIZE`。',
    'To ship Rust for other projects to install, publish the crate as a package: see [Publishing packages](/guide/publishing/#rust).':
        '要发布 Rust 供其他项目安装，请把 crate 作为包发布：参见[发布包](/guide/publishing/#rust)。',
    TypeScript: 'TypeScript',
    'A `.rs` import is typed like a header, through `@crossbind/typescript-config`; set it up as in [Runtime API](/guide/runtime-api/#types).':
        '`.rs` 导入与头文件一样，通过 `@crossbind/typescript-config` 获得类型；设置方法见 [Runtime API](/guide/runtime-api/#types)。',
};
