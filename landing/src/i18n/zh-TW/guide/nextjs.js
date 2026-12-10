// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        '把 crossbind 加入 Next.js 應用程式：用 crossbind(nextConfig) 包裝它的設定，可在 Turbopack 或 webpack 下使用，並從用戶端元件呼叫 C++。',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js 沒有外掛清單，因此由 `crossbind()` 包裝它的設定，從 Next 16 起，在 Turbopack（預設）或 webpack（`--webpack`）下都能使用。C++ 在瀏覽器中執行，因此由用戶端元件（Client Component）呼叫它。',
    'Set up': '設定',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'CommonJS 設定也以同樣的方式使用它：`module.exports = crossbind(nextConfig)`；函式形式的設定仍然是函式：`crossbind((phase) => ({ ... }))`。App Router 和 Pages Router 的用法相同。',
    'Call the C++ from a client component, `initNative()` in an effect:': '從用戶端元件呼叫 C++，並在 Effect 中呼叫 `initNative()`：',
    'What the wrapper adds': '包裝函式加入了什麼',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` 會把 `crossbind.js` 和 `crossbind.wasm` 放在 `/_next/static/crossbind/` 下，由 `next start` 提供。',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` 會在 `/_crossbind/` 下提供除錯版膠水程式碼，C++ 修改後，頁面請求它時會重新連結：請重新整理頁面。',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "設定了 `target.runtime: 'mt'` 的多執行緒頁面會在每個路由上從 `next dev` 和 `next start` 取得隔離標頭。靜態匯出（`output: 'export'`）沒有伺服器，因此由託管它的主機送出這些標頭：[執行緒與 worker](/guide/threads/#coop-coep)。",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        '除了你自己的鍵之外，包裝函式還會加入 Turbopack 的 `rules` 和 `resolveAlias`、`webpack` hook、`next dev` 下針對 `/_crossbind/:file` 的 `rewrites` 項目、`mt` 建置的隔離 `headers`，以及在你的之後執行的 `compiler.runAfterProductionCompile`。',
    'C++ on the server, and apps': '伺服器上的 C++ 與應用程式',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        '包裝函式建置的是瀏覽器的 wasm。需要在伺服器上執行 C++ 的路由處理器或伺服器元件要使用 Node 建置：請參閱 [Node.js](/guide/node/)。`crossbind app build` 會用網站的靜態匯出製作桌面或行動應用程式，其中的 C++ 在應用程式中以原生方式執行：請參閱[應用程式](/guide/apps/)，以及說明它如何執行 Next 的[工具](/reference/cli/app/#tool)。',
    'Check it': '驗證',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`：C++ 呼叫會回傳結果，膠水程式碼在 `/_crossbind/crossbind.js` 回應 200。',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`：`.next/static/crossbind/` 中包含 `crossbind.js` 和 `crossbind.wasm`。',
    '`npx next start`: the same page works.': '`npx next start`：同一個頁面可以正常運作。',
    'Both again with `--webpack`, if the project builds with webpack.': '如果專案使用 webpack 建置，請加上 `--webpack` 再執行一次這兩項。',
    Pitfalls: '常見陷阱',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**伺服器元件呼叫 C++。**請從用戶端元件呼叫它，並在 Effect 中呼叫 `initNative()`。',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Turbopack 下的新匯入。**Turbopack 會在載入設定時讀取 `cargo:` 匯入和依賴套件的標頭檔：加入新的匯入後，請重新啟動 `next dev`。',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**另一個主機名稱。**如果開發伺服器是透過與它自己的主機名稱不同的名稱開啟的（例如在 `localhost` 上執行的伺服器用 `127.0.0.1` 開啟），Next 會拒絕提供它的 `/_next/*` 檔案：請開啟它印出的主機，或設定 `allowedDevOrigins`。',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 或更舊版本。**`crossbind(nextConfig)` 需要 Next 16：它的建置 hook 和開發輸出資料夾。',
};
