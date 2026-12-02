// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Chinese (China), keyed by its English.
export default {
    'Bundler plugins': '打包工具插件',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        '一个插件适用于所有工具：crossbind()。它可以放进 Vite、Webpack、Rspack、Rsbuild、Rollup、esbuild 和 Bun 的插件列表，也可以包装 Metro 和 Next.js 的配置；本页还介绍其他工具如何接入。',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        '一个插件服务于所有工具：`crossbind()`。它把你导入的每个头文件和 `.rs` 文件变成 JavaScript 模块。对于 Web，它还会在你开发时编译 wasm，并随 bundle 一起输出；在 React Native 应用中，原生代码则由应用的 Xcode 和 Gradle 构建来编译。',
    'What each tool takes': '各工具的用法',
    Tool: '工具',
    'Where `crossbind()` goes': '`crossbind()` 放在哪里',
    'Builds for': '构建目标',
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[浏览器](/guide/browser/)和[应用](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: '浏览器',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) 和 Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) 和 Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`': '包装配置：`crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/)，以及 Expo 的 Web 构建',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': '包装配置：`crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': '浏览器，使用 Turbopack 或 webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        '工具第一次使用 `crossbind()` 的方式，决定了由哪个集成来响应：crossbind 自带 Vite、Rollup、Webpack、Rsbuild、esbuild、Metro 和 Next.js 的集成，[其他工具](#own-plugin)则通过扩展接入。每个集成都会从工具运行的文件夹中读取项目的 `crossbind.config.js` 或 `crossbind.config.mjs`。不用打包工具的页面则改用 CLI 构建：参见[不用打包工具](/guide/browser/#no-bundler)。',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        '它放在你的框架插件旁边；React、Vue 和 Svelte 不需要其他任何设置。',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        '当编译器应用它时，`crossbind()` 会添加把头文件和 `.rs` 文件变成模块的规则，以及开发服务器的 COOP/COEP 标头和提供编译后模块的中间件。你自己的 `devServer` 块保持不变：crossbind 的标头会并入其 `headers`，它的中间件会放在你的 `setupMiddlewares` 之前。',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.': 'Rspack 通过其与 Webpack 兼容的 API 使用同一个插件。',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        '它放在 Rsbuild 自己的 `plugins` 中，而不是 `tools.rspack` 中：在那里，它会基于 Rsbuild 的 Rspack 构建页面，为开发服务器和预览服务器添加 COOP/COEP，并为开发服务器添加提供编译后模块的中间件。',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        '用于普通的 Rollup 或 Rolldown 构建。Rollup 没有开发服务器：`rollup -c -w` 会在原生文件发生变化时重新构建 wasm，但不会刷新页面。',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        '打包步骤会把 `crossbind.js` 和 `crossbind.wasm` 写入输出目录。普通的 Rollup 没有基础路径，因此生成的代码会从站点根目录加载它们。',
    'esbuild and Bun': 'esbuild 和 Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:': '从 1.2.22 起，Bun 可以在 `Bun.build` 中使用同一个插件：',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        '每次构建都会在输出旁写入 `crossbind.js` 和 `crossbind.wasm`，页面从 `publicPath` 或站点根目录加载它们。esbuild 自带的服务器不发送标头，因此多线程页面需要一个会发送标头的服务器。',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro 没有插件列表，因此由 `crossbind()` 作为最外层来包装它的配置。它与 React Native 应用的其余部分一起设置：参见 [React Native](/guide/react-native/#metro)；它还会生成 Web 构建，参见 [Expo](/guide/react-native/#expo)。',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Next.js 也没有插件列表，因此由 `crossbind()` 包装它的配置，从 Next 16 起，Turbopack 和 webpack 下均可使用。',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'C++ 在浏览器中运行，因此请在客户端组件中调用它，并在 Effect 中调用 `initNative()`。`next build` 会把编译后的模块放在 `/_next/static/crossbind/` 下，`next dev` 会在页面请求时提供它，多线程页面的每个路由都会带上 COOP/COEP。在 Turbopack 下，`next dev` 需要重启后才能发现新的 `cargo:` 导入或包头文件。',
    'Another bundler': '其他打包工具',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'crossbind 不认识的工具，可以通过提供 `integration` 的扩展接入：它的 `claims` 说明 `crossbind()` 的哪种首次使用属于它的工具，它的 `plugin(api)` 则根据 crossbind 交给它的 api 生成该工具的插件。没有插件列表的工具，则通过 `wraps` 和 `wrap`，改为用 `crossbind(config)` 包装其配置。扩展参考文档中的 [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) 一节给出了约定，仓库中的 `extensions/rollup` 是最小、最适合照抄的一个；请在 `crossbind.config.js` 的 `extensions` 中列出你的扩展。',
};
