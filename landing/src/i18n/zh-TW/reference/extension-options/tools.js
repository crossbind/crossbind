// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Bundler plugins': '打包工具外掛',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        '一個外掛適用於所有工具：crossbind()。它可以放進 Vite、Webpack、Rspack、Rsbuild、Rollup、esbuild 和 Bun 的外掛清單，也可以包住 Metro 和 Next.js 的設定；本頁也說明其他工具如何加入。',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        '一個外掛就能服務所有工具：`crossbind()`。它會把你匯入的每個標頭檔和 `.rs` 檔案變成 JavaScript 模組。在 Web 上，它還會在你開發時編譯 wasm，並隨 bundle 一起輸出；在 React Native 應用程式中，原生程式碼則由應用程式的 Xcode 和 Gradle 建置來編譯。',
    'What each tool takes': '各工具的用法',
    Tool: '工具',
    'Where `crossbind()` goes': '`crossbind()` 放在哪裡',
    'Builds for': '建置目標',
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': '瀏覽器、應用程式',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup 與 Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild 和 Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': '瀏覽器；應用程式透過 `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`': '包住設定：`crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/)，以及 Expo 的 Web 建置',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': '包住設定：`crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export': '瀏覽器（使用 Turbopack 或 webpack）；應用程式則使用其靜態匯出',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        '工具第一次使用 `crossbind()` 的方式，決定由哪個整合來回應：crossbind 內建 Vite、Rollup、Webpack、Rsbuild、esbuild、Metro 和 Next.js 的整合，[其他工具](#own-plugin)則透過擴充功能加入。每個整合都會從工具執行所在的資料夾讀取專案的 `crossbind.config.js` 或 `crossbind.config.mjs`，指南中每個工具的頁面會說明如何設定。頁面可以為[瀏覽器](/guide/browser/)建置，也可以在 `crossbind app` 執行工具時為[應用程式](/guide/apps/)建置（[工具](/reference/cli/app/#tool)）。不使用打包工具的頁面則改用 CLI 建置：請參閱[不使用打包工具](/guide/browser/#no-bundler)。',
    'Another bundler': '其他打包工具',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'crossbind 不認得的工具，可以透過提供 `integration` 的擴充功能加入：它的 `claims` 說明 `crossbind()` 的哪種首次使用屬於它的工具，它的 `plugin(api)` 則根據 crossbind 交給它的 api 產生該工具的外掛。沒有外掛清單的工具，則透過 `wraps` 和 `wrap`，改用 `crossbind(config)` 包住它的設定。擴充功能參考文件中的[整合](/reference/extension-api/languages/#integrations)一節說明了這份約定，儲存庫中的 `extensions/rollup` 是最小、最適合照著做的一個；請在 `crossbind.config.js` 的 `extensions` 中列出你的擴充功能。',
    Browser: '瀏覽器',
};
