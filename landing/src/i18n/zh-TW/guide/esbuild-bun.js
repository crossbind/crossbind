// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Chinese (Taiwan), keyed by its English.
export default {
    'esbuild and Bun': 'esbuild 和 Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        '在使用 esbuild JS API 或 Bun.build 的建置腳本中加入 crossbind：把 crossbind() 放進 plugins，膠水程式碼寫在建置輸出旁。',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'esbuild 的 JS API 和 `Bun.build` 都在 plugins 中接受 `crossbind()`。標頭檔和 `.rs` 匯入會變成模組，`cargo:` 匯入或依賴套件的標頭檔會解析到對應的檔案，每次建置都會在輸出旁寫出 `crossbind.js` 和 `crossbind.wasm`。',
    'Set up': '設定',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 或更新版本透過它的 JS API（`esbuild.build`、`esbuild.context`）並搭配 `bundle: true` 使用它；單獨的命令列不接受外掛：',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 或更新版本，透過 `Bun.build`：',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        '頁面會從建置的 `publicPath` 或網站根目錄載入膠水程式碼：當 `outdir` 由子資料夾提供服務時，請設定 `publicPath`。專案的其餘部分對每個打包工具都一樣：[瀏覽器](/guide/browser/#setup)。',
    "As an app's page": '作為應用程式的頁面',
    "Set `page: ['node', 'build.mjs']` or `page: ['bun', 'build.ts']` in crossbind.config.js. The app includes the whole page folder. Start with a clean folder dedicated to the page, as stale files can otherwise ship with it.":
        "在 crossbind.config.js 中設定 `page: ['node', 'build.mjs']` 或 `page: ['bun', 'build.ts']`。應用程式會包含整個頁面資料夾。請從一個專用於頁面的乾淨資料夾開始，否則過時的檔案可能會隨應用程式一起發布。",
    Threads: '執行緒',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        'esbuild 的 `serve` 不會送出你設定的標頭，因此多執行緒頁面在開發時需要另一個伺服器（任何能送出這兩個標頭的靜態伺服器，例如搭配 `serve.json` 的 `serve`），在正式環境中則由主機送出這兩個標頭：[執行緒與 worker](/guide/threads/#coop-coep)。',
    'Check it': '驗證',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        '建置以 0 結束，`dist/` 中包含 bundle、`crossbind.js` 和 `crossbind.wasm`。',
    "Served with the page's `index.html`, the C++ call returns.": '與頁面的 `index.html` 一起提供服務時，C++ 呼叫會回傳結果。',
    Pitfalls: '常見陷阱',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**沒有打包。**設定 `bundle: false` 時，esbuild 會原樣保留標頭檔匯入，而瀏覽器無法載入標頭檔。',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun 1.2.22 之前的版本。**外掛在 `onEnd` 中進行連結，而 Bun 在 1.2.22 才加入它：較舊的 Bun 會讓建置停止。',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**監看模式。**`context.watch()` 會在 C++ 修改後重新建置並重新連結；請重新整理頁面以使用新的 wasm。',
};
