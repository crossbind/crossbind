// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Chinese (China), keyed by its English.
export default {
    'Threads and workers': '线程与 worker',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.': 'st 与 mt、useWorker，以及生产环境所需的 COOP/COEP 标头。',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "两个相互独立的开关：`threading: 'st' | 'mt'` 是构建时的选择，决定 wasm 模块内部是否使用线程；`useWorker` 是运行时的选择，决定模块运行在哪个 JavaScript 线程上。你可以只用其一、两者都用，或都不用。",
    'The two axes': '两个维度',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`，浏览器的默认设置',
    'wasm in one Web Worker, main thread stays free': 'wasm 在一个 Web Worker 中运行，主线程保持空闲',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm 在 worker 中运行，pthreads 从那里启动：需要 COOP/COEP；默认开启 OPFS',
    'wasm on the main thread, synchronous calls': 'wasm 在主线程上运行，调用是同步的',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        '在主线程上通过 `SharedArrayBuffer` 使用 pthreads：需要 COOP/COEP',
    'You want': '你想要',
    Pick: '选择',
    'The quickest path to C++ in the browser': '在浏览器中最快用上 C++',
    '`st`, the defaults': '`st`，使用默认设置',
    'Synchronous calls from the page': '从页面进行同步调用',
    'Persistent storage in the browser (OPFS)': '在浏览器中持久存储（OPFS）',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt`，或使用 [`-sJSPI`](/reference/bindings/cpp/#jspi) 的 `st`，在默认的 worker 中',
    'CPU-bound parallelism (image, geo, crypto)': 'CPU 密集型并行计算（图像、地理、加密）',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': '只能用 `st`，不使用 worker',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': '始终为 `mt`；无需任何服务器配置',
    'Turning on multithreading': '开启多线程',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        '只要有任何一个依赖是 `mt`，你的项目也会变成 `mt`：多线程库无法以单线程方式使用。',
    'The COOP/COEP requirement': 'COOP/COEP 要求',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        '多线程 wasm 需要 `SharedArrayBuffer`，而浏览器只在跨源隔离的情况下才提供它。你的托管服务器必须发送两个响应标头：',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        '没有它们，`SharedArrayBuffer` 就是未定义的，初始化会悄无声息地失败。请在已部署页面的控制台中检查：',
    Host: '托管环境',
    'Where the headers go': '标头的设置位置',
    'Vite dev server and preview': 'Vite 开发服务器和预览',
    'sent by `crossbind()`': '由 `crossbind()` 发送',
    'Webpack and Rspack dev servers': 'Webpack 和 Rspack 开发服务器',
    'Rsbuild dev server and preview': 'Rsbuild 开发服务器和预览',
    '`next dev` and `next start`': '`next dev` 和 `next start`',
    'sent by `crossbind(nextConfig)`': '由 `crossbind(nextConfig)` 发送',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': '`vercel.json` 中的 `headers` 数组',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': '`_headers` 文件',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` 以及对应的 COEP 设置',
    'Express or your own server': 'Express 或你自己的服务器',
    'middleware that sets both on every response': '在每个响应上同时设置这两个标头的中间件',
    '`serve`, for a static page': '`serve`，用于静态页面',
    'a `serve.json` in the folder it starts in': '它启动时所在文件夹中的 `serve.json`',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': '响应标头策略',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there': '无：它不会发送你设置的标头，因此 `mt` 构建无法在那里运行',
    'require-corp blocks third-party assets': 'require-corp 会拦截第三方资源',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        '跨源的图片、字体和脚本将无法加载，除非它们发送 `Cross-Origin-Resource-Policy: cross-origin`。你可以带上 `crossorigin` 属性从支持 CORS 的服务器加载它们，改用 `Cross-Origin-Embedder-Policy: credentialless`，或者通过你自己的源代理这些资源。',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        '这些标头作用于整个页面，而且 `Cross-Origin-Opener-Policy: same-origin` 还会切断页面与它打开的其他源弹出窗口之间的联系，而弹出式登录正依赖这种联系。',
    'What changes with useWorker': 'useWorker 会改变什么',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        '模块在它自己的 Web Worker 中运行，页面通过代理与它通信：API 相同，但每次调用都会返回 Promise。它在所有浏览器中默认开启；传入 `useWorker: false` 可以让模块留在页面线程上。[Worker 模式](/reference/js/init-native/#worker)列出了所有变化。',
    'Where it does not apply': '不适用的情况',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**边缘运行环境**（Cloudflare Workers、Deno Deploy、Vercel Edge）没有 Worker 构造函数，也没有 `SharedArrayBuffer`：只能用 `st`，`m.FS` 位于内存中。',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        '**React Native** 构建始终为 `mt`，使用设备自身的线程：不需要任何标头，`useWorker` 也不适用。Expo 应用的 Web 构建是浏览器构建：在那里使用 `mt` 需要这些标头。',
    '**Node.js** runs `mt` without any host configuration.': '**Node.js** 无需任何服务器配置即可运行 `mt`。',
    Pitfalls: '常见陷阱',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**开发环境正常，生产环境失败。**`mt` 构建需要开发服务器会发送、而你的托管服务器可能不会发送的标头。请检查 `crossOriginIsolated`。',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**混用构建。**在一个 bundle 中混用 `mt` 和 `st` 构建会导致流式编译错误。切换之后，请清理并重新构建。',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**多线程启动卡住且没有报错。**首先怀疑存储后端被阻塞：存在 OPFS 并不代表它能工作，例如 Playwright 自带的 WebKit。运行时会在挂载前尝试它，失败时会记录一条错误并回退到 `/memfs/`。',
};
