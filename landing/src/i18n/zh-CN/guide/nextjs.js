// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Chinese (China), keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        '把 crossbind 加入 Next.js 应用：用 crossbind(nextConfig) 包装它的配置，可在 Turbopack 或 webpack 下使用，并从客户端组件调用 C++。',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js 没有插件列表，因此由 `crossbind()` 包装它的配置，从 Next 16 起，在 Turbopack（默认）或 webpack（`--webpack`）下均可使用。C++ 在浏览器中运行，因此由客户端组件调用它。',
    'Set up': '设置',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'CommonJS 配置也以同样的方式使用它：`module.exports = crossbind(nextConfig)`；函数形式的配置仍然是函数：`crossbind((phase) => ({ ... }))`。App Router 和 Pages Router 的用法相同。',
    'Call the C++ from a client component, `initNative()` in an effect:': '从客户端组件调用 C++，并在 Effect 中调用 `initNative()`：',
    'What the wrapper adds': '包装器添加了什么',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` 会把 `crossbind.js` 和 `crossbind.wasm` 放在 `/_next/static/crossbind/` 下，由 `next start` 提供服务。',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` 在 `/_crossbind/` 下提供调试版胶水代码，C++ 修改后，页面请求它时会重新链接：请重新加载页面。',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "设置了 `target.runtime: 'mt'` 的多线程页面会在每个路由上从 `next dev` 和 `next start` 获得隔离标头。静态导出（`output: 'export'`）没有服务器，因此由托管它的服务器发送这些标头：[线程与 worker](/guide/threads/#coop-coep)。",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        '除了你自己的键之外，包装器还会添加 Turbopack 的 `rules` 和 `resolveAlias`、`webpack` 钩子、`next dev` 下针对 `/_crossbind/:file` 的 `rewrites` 条目、`mt` 构建的隔离 `headers`，以及在你的之后运行的 `compiler.runAfterProductionCompile`。',
    'C++ on the server, and apps': '服务器上的 C++ 与应用',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        '包装器构建的是浏览器的 wasm。需要在服务器上运行 C++ 的路由处理程序或服务器组件使用 Node 构建：参见 [Node.js](/guide/node/)。`crossbind app build` 会用网站的静态导出制作桌面或移动应用，其中的 C++ 在应用中以原生方式运行：参见[应用](/guide/apps/)，以及介绍它如何运行 Next 的[工具](/reference/cli/app/#tool)。',
    'Check it': '验证',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`：C++ 调用返回结果，胶水代码在 `/_crossbind/crossbind.js` 返回 200。',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`：`.next/static/crossbind/` 中包含 `crossbind.js` 和 `crossbind.wasm`。',
    '`npx next start`: the same page works.': '`npx next start`：同一个页面可以正常工作。',
    'Both again with `--webpack`, if the project builds with webpack.': '如果项目使用 webpack 构建，请用 `--webpack` 再执行一次这两项。',
    Pitfalls: '常见陷阱',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**服务器组件调用 C++。**请从客户端组件调用它，并在 Effect 中调用 `initNative()`。',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Turbopack 下的新导入。**Turbopack 在加载配置时读取 `cargo:` 导入和依赖的头文件：添加新的导入后，请重新启动 `next dev`。',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**另一个主机名。**如果开发服务器是通过与它自己的主机名不同的名称打开的（例如在 `localhost` 上运行的服务器用 `127.0.0.1` 打开），Next 会拒绝提供它的 `/_next/*` 文件：请打开它输出的主机，或设置 `allowedDevOrigins`。',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 或更早版本。**`crossbind(nextConfig)` 需要 Next 16：它的构建钩子和开发输出文件夹。',
};
