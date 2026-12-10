// The guide's "Vite" page (src/guide/pages/vite.js) in Chinese (China), keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        '把 crossbind 加入 Vite 项目：把 crossbind() 放在框架插件旁，开发服务器会重新构建 wasm，构建会把它一起发布。',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '放在 Vite plugins 中的 `crossbind()` 会把你导入的每个头文件和 `.rs` 文件转换为模块。原生文件发生变化时，`vite` 会重新构建 wasm 并重新加载页面，`vite build` 会把 wasm 放在你的 bundle 旁。React、Vue、Svelte、Solid 和 Preact 除了它们自己的插件之外不需要任何东西。',
    'Set up': '设置',
    "Add `crossbind()` to the plugins, beside your framework's:": '把 `crossbind()` 加入 plugins，放在框架插件旁：',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        '项目的其余部分（`crossbind.config.js`、`src/native` 中的 C++ 以及页面导入的头文件）对每个打包工具都一样：参见[浏览器](/guide/browser/#setup)。',
    'Develop and build': '开发与构建',
    'The plugin:': '该插件：',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        '从开发服务器和 `vite preview` 发送 `Cross-Origin-Opener-Policy` 和 `Cross-Origin-Embedder-Policy`，因此多线程构建无需你配置服务器即可运行；',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        '监听原生源码 `paths.native`（未设置时为 `src/native`）：在其中保存 `.cpp`、`.h` 或 `.rs` 文件会重新构建 wasm 并重新加载页面；',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        '从最新的构建提供 `/crossbind.js`、`/crossbind.wasm` 和 `/crossbind.data.txt`；',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        '从 Vite 的 `base` 加载它们，因此使用 `--base /app/` 的构建可以从 `/app/` 运行。',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` 和 `crossbind app build` 也会运行 Vite，用页面制作应用：参见[应用](/guide/apps/)。',
    'Threads in production': '生产环境中的线程',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "插件只从开发服务器和 `vite preview` 发送隔离标头。多线程构建（`target.runtime: 'mt'`）在 `vite preview` 中可以运行，但在不发送这些标头的服务器上会失败，而构建的输出中不会有任何警告：请在服务器上设置它们，[线程与 worker](/guide/threads/#coop-coep) 给出了每种服务器的设置方法。单线程构建不需要这些标头。",
    'Check it': '验证',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` 启动后，网络（Network）面板中 `/crossbind.js`、`/crossbind.wasm` 和 `/crossbind.data.txt` 都没有 404。',
    'A call into the C++ returns, after `await initNative()`.': '在 `await initNative()` 之后，对 C++ 的调用会返回结果。',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` 会写出包含 bundle、`crossbind.js` 和 `crossbind.wasm` 的 `dist/`。',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` 会提供构建产物，在控制台中，多线程页面的 `crossOriginIsolated === true`。',
    Pitfalls: '常见陷阱',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**自己设置隔离标头。**插件已经在开发和预览时发送了这些标头：再加一层只会让下一个阅读配置的人感到困惑。',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**在 Vite 配置中设置 crossbind 的路径。**插件从 `crossbind.config.js` 读取它们：请在那里修改。',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**运行时与预期不符。**除非 `crossbind.config.js` 设置了 `target.runtime: 'mt'`，否则线程不会运行。",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**页面仍能加载，但构建出错。**开发服务器会在覆盖层中显示失败信息，页面运行的是上一次成功的构建：运行一次 `npx vite build` 可以看到完整的错误。',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**编辑 C++ 后没有重新构建。**开发服务器监听的是 `paths.native`：如果源码已移出 `src/native`，请让它指向新位置。',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        '完整项目：[web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite)、[web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) 和 [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite)。',
};
