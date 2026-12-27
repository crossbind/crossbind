// The reference's "TypeScript" page (src/reference/pages/js/typescript.js) in Chinese (China), keyed by its English.
export default {
    TypeScript: 'TypeScript',
    'The .d.ts files crossbind writes for the headers and crates you import, and what they leave as any.':
        'crossbind 为你导入的头文件和 crate 写出的 .d.ts 文件，以及其中保留为 any 的内容。',
    'crossbind writes a `.d.ts` for each header and crate you import, so an editor knows every bound function and class.':
        'crossbind 会为你导入的每个头文件和 crate 写出一个 `.d.ts`，因此编辑器能知道每个已绑定的函数和类。',
    'Declarations of every native import, C++ headers, app-local `.rs` files, `cargo:` crates and `conan:` headers, go under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`, never next to your sources. Install the shared config and extend it once (TypeScript 5.5 or later):':
        '每个原生导入（C++ 头文件、应用本地的 `.rs` 文件、`cargo:` crate 和 `conan:` 头文件）的声明都放在 `.crossbind/types/`、`.crossbind/rust-crates/types/` 和 `.crossbind/conan/types/` 下，绝不会放在你的源文件旁边。安装共享配置并继承一次即可（需要 TypeScript 5.5 或更高版本）：',
    'It overlays `.crossbind/types/` on the project with `rootDirs`, so `./native/x.h` and `./native/x.rs` find their declarations, and includes those of `cargo:` and `conan:`. A tsconfig with an `include` of its own replaces that list: keep `.crossbind/rust-crates/types/**/*.d.ts` and `.crossbind/conan/types/**/*.d.ts` in yours. With another `paths.cache`, write both settings with that folder in place of `.crossbind`; when you extend another config too, give `extends` both, as an array.':
        '它通过 `rootDirs` 把 `.crossbind/types/` 叠加到项目上，因此 `./native/x.h` 和 `./native/x.rs` 能找到各自的声明，并包含 `cargo:` 和 `conan:` 的声明。带有自己 `include` 的 tsconfig 会替换这个列表：请在你的列表中保留 `.crossbind/rust-crates/types/**/*.d.ts` 和 `.crossbind/conan/types/**/*.d.ts`。如果使用其他 `paths.cache`，请在这两项设置中用该文件夹代替 `.crossbind`；如果你还继承了其他配置，请以数组形式把两者都交给 `extends`。',
    'What an import gets': '导入会得到什么',
    "From a C++ header, classes get typed constructors, fields and methods, for what the bindings take: primitives, `std::string` and `shared_ptr<Class>`. A Rust import's types follow [Rust types](/reference/bindings/rust/). `initNative` returns `Promise<unknown>`.":
        '对于 C++ 头文件，类会得到带类型的构造函数、字段和方法，类型覆盖绑定所接受的内容：基本类型、`std::string` 和 `shared_ptr<Class>`。Rust 导入的类型遵循 [Rust 类型](/reference/bindings/rust/)。`initNative` 返回 `Promise<unknown>`。',
    'What the parser does not understand is left out with a log line, and its name typed `any`, as vector classes are: the list of names always comes from the bridge, so none is missing. Wrap one in a typed facade where it matters.':
        '解析器无法理解的内容会被省略并记录一行日志，其名称的类型为 `any`，vector 类就是如此：名称列表始终来自桥接层，因此不会缺少任何名称。在重要的地方，可以用带类型的外层封装把它包起来。',
    'Worker mode': 'Worker 模式',
    "The declarations describe the module as it is called on the page thread. In worker mode every call returns a promise: set `dts: 'promise'` in `crossbind.config.js` so every generated return type is a `Promise` too. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) gets such types by itself.":
        "这些声明描述的是在页面线程上调用时的模块。在 worker 模式下，每个调用都返回 Promise：请在 `crossbind.config.js` 中设置 `dts: 'promise'`，让生成的每个返回类型也都是 `Promise`。用 [`-sJSPI`](/reference/bindings/cpp/#jspi) 链接的模块会自动得到这样的类型。",
    'Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X(...)` anyway, which does nothing on a sync runtime and is needed under a worker.':
        '构造函数的类型仍然是同步的，因为 TypeScript 没有异步构造函数：无论如何都写成 `await new X(...)`，它在同步运行时中不起作用，在 worker 下则是必需的。',
    "A package's types": '包的类型',
    "An app does not type the headers of the packages it uses: each package publishes its own. `cpp({ types: true })` in the package's `crossbind.config.js` writes one declaration over every public header, in `dist/types/index.d.ts`, and sets `types` and `typesVersions` in its `package.json`; a package meant for worker mode adds `dts: 'promise'`. Only the module's own helpers, as `FS`, still need typings by hand.":
        "应用不为它使用的包的头文件生成类型：每个包会发布它自己的类型。包的 `crossbind.config.js` 中的 `cpp({ types: true })` 会写出一个涵盖所有公共头文件的声明，位于 `dist/types/index.d.ts`，并在其 `package.json` 中设置 `types` 和 `typesVersions`；面向 worker 模式的包要加上 `dts: 'promise'`。只有模块自己的辅助函数（例如 `FS`）仍需手写类型。",
};
