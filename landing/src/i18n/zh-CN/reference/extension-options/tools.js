// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Chinese (China), keyed by its English.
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
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': '浏览器、应用',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup 和 Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild 和 Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': '浏览器；应用通过 `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`': '包装配置：`crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/)，以及 Expo 的 Web 构建',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': '包装配置：`crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export': '浏览器，使用 Turbopack 或 webpack；应用则使用其静态导出',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        '工具第一次使用 `crossbind()` 的方式，决定了由哪个集成来响应：crossbind 自带 Vite、Rollup、Webpack、Rsbuild、esbuild、Metro 和 Next.js 的集成，[其他工具](#own-plugin)则通过扩展接入。每个集成都会从工具运行的文件夹中读取项目的 `crossbind.config.js` 或 `crossbind.config.mjs`，指南中每个工具的页面会说明如何设置。页面可以为[浏览器](/guide/browser/)构建，也可以在 `crossbind app` 运行工具时为[应用](/guide/apps/)构建（[工具](/reference/cli/app/#tool)）。不用打包工具的页面则改用 CLI 构建：参见[不用打包工具](/guide/browser/#no-bundler)。',
    'Another bundler': '其他打包工具',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'crossbind 不认识的工具，可以通过提供 `integration` 的扩展接入：它的 `claims` 说明 `crossbind()` 的哪种首次使用属于它的工具，它的 `plugin(api)` 则根据 crossbind 交给它的 api 生成该工具的插件。没有插件列表的工具，则通过 `wraps` 和 `wrap`，改为用 `crossbind(config)` 包装其配置。扩展参考文档中的[集成](/reference/extension-api/languages/#integrations)一节给出了约定，仓库中的 `extensions/rollup` 是最小、最适合照抄的一个；请在 `crossbind.config.js` 的 `extensions` 中列出你的扩展。',
    Browser: '浏览器',
};
