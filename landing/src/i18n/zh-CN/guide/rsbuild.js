// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Chinese (China), keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        '把 crossbind 加入 Rsbuild 项目：把 crossbind() 放进 Rsbuild 的 plugins，基于它的 Rspack 构建，并提供开发服务器和预览服务器的标头。',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '放在 Rsbuild plugins 中的 `crossbind()` 会在每个 Web 环境中基于 Rsbuild 的 Rspack 构建页面，并为 Rsbuild 的开发服务器和预览服务器提供页面所需的内容。它适用于 Rsbuild 2，可以搭配它的任何框架插件。',
    'Set up': '设置',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        '它要放在 Rsbuild 自己的 `plugins` 中，而不是 `tools.rspack` 中。不使用 Rsbuild 的 Rspack 以与 Webpack 相同的方式使用它：参见 [Webpack 与 Rspack](/guide/webpack-rspack/)。项目的其余部分对每个打包工具都一样：[浏览器](/guide/browser/#setup)。',
    'What crossbind() adds': 'crossbind() 添加了什么',
    'Header and `.rs` imports become modules in every web environment.': '在每个 Web 环境中，头文件和 `.rs` 导入都会变成模块。',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` 会把 `crossbind.js` 和 `crossbind.wasm` 放在构建产物旁。',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` 会提供胶水代码，在 C++ 修改后重新链接并重新加载页面，还会发送隔离标头；`rsbuild preview` 也会发送这些标头。在生产环境中由服务器发送它们：[线程与 worker](/guide/threads/#coop-coep)。',
    'Check it': '验证',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`：页面的 C++ 调用返回结果，`/crossbind.js` 和 `/crossbind.wasm` 都没有 404。',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`：`dist/` 中包含 `crossbind.js` 和 `crossbind.wasm`。',
    '`npx rsbuild preview`: the same page works from the build.': '`npx rsbuild preview`：同一个页面可以从构建产物正常运行。',
    Pitfalls: '常见陷阱',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**把插件放在 Rspack 的工具配置中。**放在 `tools.rspack.plugins` 中时，它会像 Webpack 集成一样进行构建，但 Rsbuild 的服务器既得不到胶水代码的中间件，也得不到标头：请把它放在 `plugins` 中。',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**服务器环境。**crossbind 只在 Web 环境中添加它的部分：C++ 在浏览器中运行。',
};
