// The Integrations page of the guide (src/guide/pages/integrations.js) in Chinese (Taiwan), keyed by its English: its rows and what search reads.
export default {
    Integrations: '整合',
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'crossbind 支援的打包工具、行動和桌面框架、執行環境和套件 registry，點選即可查看各自的設定方式。',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        '能和 crossbind 搭配使用的工具，從專案中的打包工具，到原生程式碼的來源 registry。',
    Bundlers: '打包工具',
    'Saving a native file rebuilds the wasm and reloads the page': '儲存原生檔案就會重新建置 wasm 並重新載入頁面',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        '在它的 plugins 中加入 crossbind()，它會加入載入器的規則和開發伺服器的標頭',
    "The same crossbind(), through Rspack's Webpack-compatible API": '同一個 crossbind()，透過 Rspack 與 Webpack 相容的 API 使用',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        '在 Rsbuild 的 plugins 中加入 crossbind()，附帶開發伺服器的中介軟體和標頭',
    'crossbind() in a plain Rollup or Rolldown build': '在一般的 Rollup 或 Rolldown 建置中使用 crossbind()',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        '在 esbuild 的 plugins 中加入 crossbind()，膠水程式碼會寫在建置產物旁',
    "The same crossbind() in Bun.build's plugins": '在 Bun.build 的 plugins 中使用同一個 crossbind()',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        '用 crossbind(nextConfig) 包住它的設定，適用 Turbopack 或 webpack',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles': '在 Metro 打包時，把標頭檔、`.i` 和 `.rs` 的匯入轉換成模組',
    'The CLI builds a loader and its wasm for a classic script tag': 'CLI 會為傳統的 script 標籤建置載入器及其 wasm',
    'Mobile and desktop': '行動與桌面',
    'Your C++ runs as native code on iOS and Android, called over JSI': '你的 C++ 會以原生程式碼在 iOS 和 Android 上執行，透過 JSI 呼叫',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        '同樣的套件加上一個設定外掛，在開發建置中使用，因為 Expo Go 無法載入 C++',
    'The main process loads your C++ as a Node-API addon': '主行程會以 Node-API 附加元件的形式載入你的 C++',
    Runtimes: '執行環境',
    'WebAssembly, or a Node-API addon for native memory and system access': 'WebAssembly，或使用 Node-API 附加元件存取原生記憶體和系統',
    'The Worker imports the loader and its wasm, and Wrangler bundles both': 'Worker 會匯入載入器及其 wasm，再由 Wrangler 把兩者一起打包',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        '執行建置成 WASI 指令的 C 和 C++，並提供 WASI HTTP 元件服務',
    'Serves the same WASI HTTP component with `spin up`': '用 `spin up` 提供同一個 WASI HTTP 元件服務',
    'Serves the same WASI HTTP component with `wash dev`': '用 `wash dev` 提供同一個 WASI HTTP 元件服務',
    'Package registries': '套件 registry',
    'The crossbind ports: {count} C and C++ libraries, prebuilt from pinned upstream sources':
        'crossbind port：{count} 個 C 和 C++ 函式庫，根據固定版本的上游原始碼預編譯',
    'Crates declared in `cargo({ … })` and imported with `cargo:`': '在 `cargo({ … })` 中宣告，並以 `cargo:` 匯入的 crate',
    'Packages declared in `conan({ … })`, built from source for each target': '在 `conan({ … })` 中宣告的套件，會為每個目標從原始碼建置',
    'Coding agents': 'AI 程式代理',
    'Teaches a coding agent to check the fit, pick the integration and verify the build': '教 AI 程式代理判斷是否適用、選擇整合方式並驗證建置',
    '[{name}]({href}): {summary}': '[{name}]({href})：{summary}',
    Vite: 'Vite',
    Webpack: 'Webpack',
    Rspack: 'Rspack',
    Rsbuild: 'Rsbuild',
    Rollup: 'Rollup',
    esbuild: 'esbuild',
    Bun: 'Bun',
    'Next.js': 'Next.js',
    Metro: 'Metro',
    'No bundler': '不使用打包工具',
    'React Native': 'React Native',
    Expo: 'Expo',
    Electron: 'Electron',
    'Node.js': 'Node.js',
    'Cloudflare Workers': 'Cloudflare Workers',
    wasmtime: 'wasmtime',
    Spin: 'Spin',
    wasmCloud: 'wasmCloud',
    npm: 'npm',
    'crates.io': 'crates.io',
    ConanCenter: 'ConanCenter',
    'crossbind skill': 'crossbind skill',
    'A bundler with no plugin here can still drive the build: [Another bundler](/guide/bundler-plugins/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        '這裡沒有外掛的打包工具也能驅動建置：[其他打包工具](/guide/bundler-plugins/#own-plugin)列出了外掛要呼叫的函式。其他問題，請到 [Discussions](https://github.com/crossbind/crossbind/discussions) 提問。',
};
