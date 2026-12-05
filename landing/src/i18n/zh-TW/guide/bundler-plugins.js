// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Chinese (Taiwan), keyed by its English.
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
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[瀏覽器](/guide/browser/)和[應用程式](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: '瀏覽器',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) 和 Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) 和 Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`': '包住設定：`crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/)，以及 Expo 的 Web 建置',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': '包住設定：`crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': '瀏覽器，使用 Turbopack 或 webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        '工具第一次使用 `crossbind()` 的方式，決定由哪個整合來回應：crossbind 內建 Vite、Rollup、Webpack、Rsbuild、esbuild、Metro 和 Next.js 的整合，[其他工具](#own-plugin)則透過擴充功能加入。每個整合都會從工具執行所在的資料夾讀取專案的 `crossbind.config.js` 或 `crossbind.config.mjs`。不使用打包工具的頁面則改用 CLI 建置：請參閱[不使用打包工具](/guide/browser/#no-bundler)。',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        '它放在你的框架外掛旁邊；React、Vue 和 Svelte 不需要其他任何設定。',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        '當編譯器套用它時，`crossbind()` 會加入把標頭檔和 `.rs` 檔案變成模組的規則，以及開發伺服器的 COOP/COEP 標頭和提供編譯後模組的中介軟體。你自己的 `devServer` 區塊會維持原樣：crossbind 的標頭會併入它的 `headers`，它的中介軟體則會放在你的 `setupMiddlewares` 之前。',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.': 'Rspack 透過它與 Webpack 相容的 API 使用同一個外掛。',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        '它要放在 Rsbuild 自己的 `plugins` 中，而不是 `tools.rspack` 中：從那裡，它會在 Rsbuild 的 Rspack 上建置頁面，為開發伺服器和預覽伺服器加上 COOP/COEP，並為開發伺服器加上提供編譯後模組的中介軟體。',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        '用於一般的 Rollup 或 Rolldown 建置。Rollup 沒有開發伺服器：`rollup -c -w` 會在原生檔案變更時重新建置 wasm，但不會重新載入頁面。',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        '打包步驟會把 `crossbind.js` 和 `crossbind.wasm` 寫入輸出目錄。一般的 Rollup 沒有基礎路徑，所以產生的程式碼會從網站根目錄載入它們。',
    'esbuild and Bun': 'esbuild 和 Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:': '從 1.2.22 起，Bun 也能在 `Bun.build` 中使用同一個外掛：',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        '每次建置都會在產物旁寫入 `crossbind.js` 和 `crossbind.wasm`，頁面會從 `publicPath` 或網站根目錄載入它們。esbuild 內建的伺服器不會傳送標頭，所以多執行緒頁面需要一個會傳送標頭的伺服器。',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro 沒有外掛清單，所以由 `crossbind()` 作為最外層來包住它的設定。它會和 React Native 應用程式的其他部分一起設定：請參閱 [React Native](/guide/react-native/#metro)；它也會產生 Web 建置，請參閱 [Expo](/guide/react-native/#expo)。',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Next.js 也沒有外掛清單，所以由 `crossbind()` 包住它的設定，從 Next 16 起，在 Turbopack 或 webpack 下都能使用。',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'C++ 會在瀏覽器中執行，所以請在用戶端元件中呼叫它，並在 Effect 中呼叫 `initNative()`。`next build` 會把編譯後的模組放在 `/_next/static/crossbind/` 下，`next dev` 會在頁面要求時提供它，多執行緒頁面的每個路由都會帶有 COOP/COEP。在 Turbopack 下，`next dev` 要重新啟動後才會找到新的 `cargo:` 匯入或套件標頭檔。',
    'Another bundler': '其他打包工具',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'crossbind 不認得的工具，可以透過提供 `integration` 的擴充功能加入：它的 `claims` 說明 `crossbind()` 的哪種首次使用屬於它的工具，它的 `plugin(api)` 則根據 crossbind 交給它的 api 產生該工具的外掛。沒有外掛清單的工具，則透過 `wraps` 和 `wrap`，改用 `crossbind(config)` 包住它的設定。擴充功能參考文件中的 [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) 一節說明了這份約定，儲存庫中的 `extensions/rollup` 是最小、最適合照著做的一個；請在 `crossbind.config.js` 的 `extensions` 中列出你的擴充功能。',
};
