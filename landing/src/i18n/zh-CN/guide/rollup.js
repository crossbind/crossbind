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
    "Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup's watch.":
        '构建依赖，并把原生源码（`nativeDir`）加入 Rollup 的监听列表。',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        '链接 wasm，并把 `crossbind.js`、`crossbind.wasm` 和 `crossbind.data.txt` 作为 bundle 的资源输出。',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        '单独的 Rollup 没有基础路径，因此 bundle 会从网站根目录加载它们。它也没有开发服务器：`rollup -c -w` 会在原生文件发生变化时重新构建 wasm，但不会有任何东西重新加载页面。',
    "As an app's page": '作为应用的页面',
    "For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: 'rolldown'` or `page: 'rollup'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.":
        "对于[应用](/guide/apps/)，`crossbind build` 会运行 `rollup -c` 或 `rolldown -c`。要选择 Rolldown，请加入 Rolldown 配置文件。如果两种配置都存在，请设置 `page: 'rolldown'` 或 `page: 'rollup'`。各工具运行的命令见[页面工具](/reference/cli/app/#tool)。",
    '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.':
        '`crossbind app dev` 会提供页面服务，并在文件改变时再次运行构建命令。如果构建失败，应用会继续显示上一个可用的页面。',
    "The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: 'release'`.":
        "应用会接收整个 `output.dir` 文件夹，或包含 `output.file` 的文件夹。之前构建留下的文件也会进入应用。请为页面使用一个干净的文件夹，并用 `outDir: 'release'` 把应用放在它外面。",
    Threads: '线程',
    "A library built with `threading: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "用 `threading: 'mt'` 构建的库无论在哪里运行都需要隔离标头，而 Rollup 只负责写出 bundle：由使用该库的应用发送这些标头（[线程与 worker](/guide/threads/#coop-coep)）。",
    'Check it': '验证',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` 运行时没有错误，`dist/` 中包含你的 bundle、`crossbind.js` 和 `crossbind.wasm`。',
    'With `-w`, editing a `.cpp` file builds again.': '使用 `-w` 时，编辑 `.cpp` 文件会重新构建。',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        '使用该库的项目可以调用它：先 `await initNative()`，再调用函数。',
    Pitfalls: '常见陷阱',
    '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**原生源码在其他位置。**监听使用 `nativeDir`，未设置时为 `src/native`：源码移到其他位置后需要设置它，否则对它们的编辑不会触发任何构建。',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**用于 Node 的 IIFE 或 UMD 库。**加载器需要标准模块：请使用 `esm` 或 `cjs`。',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**把胶水代码打包进库。**插件会把 `/crossbind.js` 排除在外，以便使用该库的项目加载构建好的那份：不要打包它。',
};
