// The guide's "Rollup" page (src/guide/pages/rollup.js) in Chinese (China), keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        '用 Rollup 或 Rolldown 和 crossbind() 构建库或工具：头文件作为模块、监听原生源码，胶水代码放在 bundle 旁。',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        '适用于你直接用 Rollup 或 Rolldown 打包的库或工具。应用则应该使用 [Vite](/guide/vite/)，它会运行 Rollup 的插件钩子（包括 crossbind 的），并提供开发服务器和隔离标头。',
    'Set up': '设置',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown 在 `rolldown.config.js` 中使用同样的 `crossbind()`。它自己解析包，因此不需要 node-resolve 插件。',
    'What the plugin does': '插件做了什么',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        '把胶水代码 `/crossbind.js` 排除在 bundle 之外（bundle 在运行时加载它），并把 `cargo:` 导入和依赖的头文件解析到对应的文件。',
    'Turns each header and `.rs` file into the JavaScript of its bindings.': '把每个头文件和 `.rs` 文件转换为其绑定的 JavaScript。',
    "Builds the dependencies, and adds the native sources, `paths.native`, to Rollup's watch.":
        '构建依赖，并把原生源码（`paths.native`）加入 Rollup 的监听列表。',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        '链接 wasm，并把 `crossbind.js`、`crossbind.wasm` 和 `crossbind.data.txt` 作为 bundle 的资源输出。',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        '单独的 Rollup 没有基础路径，因此 bundle 会从网站根目录加载它们。它也没有开发服务器：`rollup -c -w` 会在原生文件发生变化时重新构建 wasm，但不会有任何东西重新加载页面。',
    "As an app's page": '作为应用的页面',
    "`crossbind app build` runs `rollup -c`, or `rolldown -c` for a project with a `rolldown.config.js`, and makes a desktop or mobile app of the page ([Apps](/guide/apps/)). `crossbind app dev` serves the page itself, which the tool's watch builds again, and opens the app on it: [The tool](/reference/cli/app/#tool) has the watch's options and the page's folder.":
        '`crossbind app build` 会运行 `rollup -c`（有 `rolldown.config.js` 的项目则运行 `rolldown -c`），并用页面制作桌面或移动应用（[应用](/guide/apps/)）。`crossbind app dev` 会自己提供页面服务（页面由工具的监听模式重新构建），并在该页面上打开应用：监听的选项和页面所在的文件夹见[工具](/reference/cli/app/#tool)。',
    Threads: '线程',
    "A library built with `target.runtime: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "用 `target.runtime: 'mt'` 构建的库无论在哪里运行都需要隔离标头，而 Rollup 只负责写出 bundle：由使用该库的应用发送这些标头（[线程与 worker](/guide/threads/#coop-coep)）。",
    'Check it': '验证',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` 运行时没有错误，`dist/` 中包含你的 bundle、`crossbind.js` 和 `crossbind.wasm`。',
    'With `-w`, editing a `.cpp` file builds again.': '使用 `-w` 时，编辑 `.cpp` 文件会重新构建。',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        '使用该库的项目可以调用它：先 `await initNative()`，再调用函数。',
    Pitfalls: '常见陷阱',
    '**Native sources elsewhere.** The watch takes `paths.native`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**原生源码在其他位置。**监听使用 `paths.native`，未设置时为 `src/native`：源码移到其他位置后需要设置它，否则对它们的编辑不会触发任何构建。',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**用于 Node 的 IIFE 或 UMD 库。**加载器需要标准模块：请使用 `esm` 或 `cjs`。',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**把胶水代码打包进库。**插件会把 `/crossbind.js` 排除在外，以便使用该库的项目加载构建好的那份：不要打包它。',
};
