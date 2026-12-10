// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Chinese (China), keyed by its English.
export default {
    'esbuild and Bun': 'esbuild 和 Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        '在使用 esbuild JS API 或 Bun.build 的构建脚本中加入 crossbind：把 crossbind() 放进 plugins，胶水代码写在构建产物旁。',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'esbuild 的 JS API 和 `Bun.build` 都在 plugins 中接受 `crossbind()`。头文件和 `.rs` 导入会变成模块，`cargo:` 导入或依赖的头文件会解析到对应的文件，每次构建都会在构建产物旁写出 `crossbind.js` 和 `crossbind.wasm`。',
    'Set up': '设置',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 或更高版本通过它的 JS API（`esbuild.build`、`esbuild.context`）并配合 `bundle: true` 使用它；单独的命令行不接受插件：',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 或更高版本，通过 `Bun.build`：',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        '页面从构建的 `publicPath` 或网站根目录加载胶水代码：当 `outdir` 由子文件夹提供服务时，请设置 `publicPath`。项目的其余部分对每个打包工具都一样：[浏览器](/guide/browser/#setup)。',
    "As an app's page": '作为应用的页面',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "没有配置文件能告诉 crossbind 哪个脚本构建页面，因此要在 `crossbind.config.js` 中指定它，例如 `app({ build: ['node', 'build.mjs'] })` 或 `['bun', 'build.bun.mjs']`（[应用](/guide/apps/)）。脚本运行时，`CROSSBIND_APP_PLATFORM` 中是应用的平台；`crossbind()` 会构建应用的宿主，并在构建写出页面后把页面放进应用（位于构建的 `outdir` 旁）。`crossbind app dev` 会在每次编辑后重新运行脚本，并自己提供页面服务：[工具](/reference/cli/app/#tool)。",
    Threads: '线程',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        'esbuild 的 `serve` 不会发送你设置的标头，因此多线程页面在开发时需要另一个服务器（任何能发送这两个标头的静态服务器，例如带 `serve.json` 的 `serve`），在生产环境中则由服务器发送这两个标头：[线程与 worker](/guide/threads/#coop-coep)。',
    'Check it': '验证',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        '构建以 0 退出，`dist/` 中包含 bundle、`crossbind.js` 和 `crossbind.wasm`。',
    "Served with the page's `index.html`, the C++ call returns.": '与页面的 `index.html` 一起提供服务时，C++ 调用会返回结果。',
    Pitfalls: '常见陷阱',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**未打包。**设置 `bundle: false` 时，esbuild 会原样保留头文件导入，而浏览器无法加载头文件。',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun 1.2.22 之前的版本。**插件在 `onEnd` 中进行链接，而 Bun 在 1.2.22 中才加入它：更早的 Bun 会让构建停止。',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**监听模式。**`context.watch()` 会在 C++ 修改后重新构建并重新链接；请重新加载页面以使用新的 wasm。',
};
