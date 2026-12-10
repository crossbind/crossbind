// The guide's "Browser" page (src/guide/pages/browser.js) in Chinese (China), keyed by its English.
export default {
    Browser: '浏览器',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        '浏览器中的 WebAssembly：设置、不用打包工具的页面、worker 以及生产环境托管。',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        '在浏览器中，你的 C++ 以 WebAssembly 的形式运行在 JavaScript 加载器之后。[打包工具插件](/reference/extension-options/tools/)会把你导入的每个头文件变成一个模块，并把 wasm 随 bundle 一起发布；不使用打包工具时，CLI 会为 `<script>` 标签构建这两者。',
    Setup: '设置',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        '浏览器项目需要对应打包工具的插件、根目录下的 `crossbind.config.js`，以及在应用代码中导入的头文件。对于基于 Vite 的 React、Vue 或 Svelte，基于 Rspack 的 React，或不用打包工具的页面，脚手架会一次设置好这三样：',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        '在已有的应用中，把 `crossbind()` 添加到你的打包工具（[打包工具插件](/reference/extension-options/tools/)），并加上这份配置：',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'C++ 代码放在 `src/native` 中。导入头文件并调用一次 `initNative()`：',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        '调用会返回 Promise，因为模块默认在 Web Worker 中运行；参见 [Worker 与存储](#runtime)。',
    'No bundler': '不用打包工具',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        '静态页面用 CLI 构建，并用 `<script>` 标签加载构建结果。把 `paths.output` 指向你提供服务的文件夹，然后为浏览器构建：',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        '这会生成 `dist/my-app-wasm-wasm32-st-release.browser.js` 及其 `.wasm`。用传统的 `<script>` 标签加载该脚本：它会定义全局的 `initNative`。`path` 指明这些文件相对于页面的位置。',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        '不使用打包工具时，构建会绑定 `src/native` 中的每个 `.h` 文件，库则通过你自己的头文件进入页面。没有开发服务器，保存时也不会重新构建。',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        '任何静态服务器都能显示该页面，例如 `npx serve`。用它部署 `dist` 文件夹：页面会从那里加载它的文件。多线程构建（`-r mt`）还需要[隔离标头](/guide/threads/#coop-coep)，`serve` 会从它启动时所在文件夹中的 `serve.json` 读取这些标头。',
    'Workers and storage': 'Worker 与存储',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "在浏览器中，`initNative()` 会在 Web Worker 中启动模块。页面永远不会因 C++ 而阻塞，每次调用都会返回 Promise，构造对象也不例外（`await new X()`）。请在 `crossbind.config.js` 中设置 `dts: 'promise'`，让生成的类型与之一致。",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        '传入 `useWorker: false` 可以让模块留在页面线程上，此时调用会直接返回值，而耗时的调用会阻塞页面：',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "`/opfs/<app>/` 下的文件在页面重新加载后依然保留；OPFS 需要 worker，并且只在 `mt` 构建中默认开启。`/memfs/<app>/` 下的文件只在本次会话中保留。更多内容见[文件](/guide/files/)。`useWorker` 和 `runtime: 'mt'` 是两个相互独立的选择（[线程与 worker](/guide/threads/)）。",
    Development: '开发',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        '第一次启动开发模式时会在 Docker 中（或在[远程运行器](/guide/remote-builds/)上）编译，需要一些时间；之后的启动会复用 `.crossbind/` 中的缓存。开发服务器构建调试版本，生产构建则构建发布版本。',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        '保存 `src/native` 中的头文件、C++ 源文件或 `.rs` 文件，会重新构建并刷新页面。Vite 和 webpack 的开发服务器以及 `vite preview` 都会发送 COOP/COEP 标头，因此多线程构建可以在本地运行。',
    'Production build': '生产构建',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        '生产构建（`vite build`、`rspack build` 或 webpack）会把 `crossbind.js` 和 `crossbind.wasm` 写入输出文件夹，有[数据文件](/guide/data-files/)时还会写入 `crossbind.data.txt`。请把它们与 bundle 一起部署。它们从 Vite 的 `base` 或 webpack 的 `output.publicPath` 加载，因此部署在子路径下的应用也能找到它们。',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "单线程构建不需要特殊的标头。`runtime: 'mt'` 构建需要 `SharedArrayBuffer`，而浏览器只在跨源隔离的页面上启用它，因此生产环境的托管服务器必须发送：",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        '没有它们，模块将无法启动；在已部署页面的控制台中，`crossOriginIsolated` 必须为 `true`。[线程与 worker](/guide/threads/#coop-coep) 介绍了各托管服务如何发送这些标头。GitHub Pages 无法发送，因此多线程构建无法在那里运行。',
    Limits: '限制',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** 在仓库中没有示例或测试，而且 webpack 插件无法在 Turbopack 下运行。',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**开发环境中的 COEP。**开发服务器会为每个构建（包括单线程构建）发送 `Cross-Origin-Embedder-Policy: require-corp`，因此没有 `Cross-Origin-Resource-Policy` 标头的跨源图片或脚本在开发环境中会加载失败，而在生产环境中不会。',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**对页面代码的同步回调**无法跨越 worker：请把它们设计为基于 Promise 的往返调用，或设置 `useWorker: false`。',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        '完整的应用（每个也都是脚手架模板）：[web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite)、[web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite)、[web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite)、[web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) 和 [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla)。',
};
