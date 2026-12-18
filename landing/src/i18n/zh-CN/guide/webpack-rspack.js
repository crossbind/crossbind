// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Chinese (China), keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack 与 Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        '把 crossbind 加入 Webpack 或 Rspack 项目：把 crossbind() 放进 plugins，它会添加加载器规则以及开发服务器的标头和中间件。',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack 和 Rspack 在 plugins 中使用同样的 `crossbind()`：两者都会先调用插件的 `apply(compiler)`，crossbind 的 webpack 集成对两者都适用。它把头文件和 `.rs` 文件变成模块，从开发服务器连同隔离标头一起提供编译好的模块，并把它写在构建产物旁。',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        '如果 webpack 和 Rspack 都有配置，请把 `page` 设为想用的工具。选择 `rspack` 时要包含 Rspack 配置。',
    'Set up': '设置',
    'Add `crossbind()` to the plugins. In Rspack:': '把 `crossbind()` 加入 plugins。在 Rspack 中：',
    'In Webpack, the same:': '在 Webpack 中也一样：',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        '项目的其余部分（`crossbind.config.js`、`src/native` 中的 C++ 以及页面导入的头文件）对每个打包工具都一样：参见[浏览器](/guide/browser/#setup)。',
    'What crossbind() adds': 'crossbind() 添加了什么',
    'As the compiler applies it, `crossbind()` adds:': '编译器应用它时，`crossbind()` 会添加：',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        '一条规则，其加载器把头文件和 `.rs` 文件变成模块，并解析 `cargo:` crate 导入、`conan:` 头文件导入和裸 Rust 包导入；',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        '开发服务器的隔离标头，以及位于你自己的中间件之前、负责链接和提供 `/crossbind.js`、`/crossbind.wasm` 和 `/crossbind.data.txt` 的中间件，它会在 `nativeDir` 下发生变化后重新加载页面。',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        '运行时会从 webpack 解析出的 `output.publicPath`（包括 `auto`）加载，因此从 `/app/` 提供服务的应用会在那里找到它。生产构建会在 webpack 的输出旁写出 `crossbind.js`、`crossbind.wasm`，有[数据文件](/guide/data-files/)时还会写出 `crossbind.data.txt`。',
    'Your own devServer': '你自己的 devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        '你自己的 `devServer` 配置块会保持不变：crossbind 会把它的标头添加到你的标头中，并把它的中间件放在你的 `setupMiddlewares` 提供的中间件之前。',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        '你自己设置的名为 `Cross-Origin-Opener-Policy` 或 `Cross-Origin-Embedder-Policy` 的标头会取代 crossbind 的，而多线程构建要求它们分别为 `same-origin` 和 `require-corp`。在生产环境中由服务器发送它们：[线程与 worker](/guide/threads/#coop-coep)。',
    'Check it': '验证',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        '开发服务器启动，页面加载时 `/crossbind.js` 和 `/crossbind.wasm` 都没有 404。',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        '保存 `src/native` 下的 `.cpp` 或 `.h` 文件会重新构建并重新加载页面。',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        '生产构建会写出包含 `crossbind.js` 和 `crossbind.wasm` 的 `dist/`，预加载数据文件时还包含 `crossbind.data.txt`。',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        '在 `await initNative()` 之后，对 C++ 的调用会返回结果，多线程页面的 `crossOriginIsolated === true`。',
    Pitfalls: '常见陷阱',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**为头文件添加自己的规则。**`crossbind()` 已经为 `.h` 文件添加了规则；另一条规则会把它们交给无法解析 C 的 Babel 或 SWC。',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**其他隔离标头。**`devServer.headers` 中除 `same-origin` 和 `require-corp` 之外的值会让多线程构建无法运行。',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js。**它的配置要用 `crossbind(nextConfig)` 包装，而不是添加插件：参见 [Next.js](/guide/nextjs/)。',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        '完整项目：[web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack)。',
};
