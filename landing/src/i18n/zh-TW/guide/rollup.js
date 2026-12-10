// The guide's "Rollup" page (src/guide/pages/rollup.js) in Chinese (Taiwan), keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        '用 Rollup 或 Rolldown 和 crossbind() 建置函式庫或工具：標頭檔作為模組、監看原生原始碼，膠水程式碼放在 bundle 旁。',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        '適用於你直接用 Rollup 或 Rolldown 打包的函式庫或工具。應用程式則應該使用 [Vite](/guide/vite/)，它會執行 Rollup 的外掛 hook（包括 crossbind 的），並提供開發伺服器和隔離標頭。',
    'Set up': '設定',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown 在 `rolldown.config.js` 中使用同樣的 `crossbind()`。它會自行解析套件，因此不需要 node-resolve 外掛。',
    'What the plugin does': '外掛做了什麼',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        '把膠水程式碼 `/crossbind.js` 排除在 bundle 之外（bundle 會在執行時載入它），並把 `cargo:` 匯入和依賴套件的標頭檔解析到對應的檔案。',
    'Turns each header and `.rs` file into the JavaScript of its bindings.': '把每個標頭檔和 `.rs` 檔案轉換成其綁定的 JavaScript。',
    "Builds the dependencies, and adds the native sources, `paths.native`, to Rollup's watch.":
        '建置依賴套件，並把原生原始碼（`paths.native`）加入 Rollup 的監看清單。',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        '連結 wasm，並把 `crossbind.js`、`crossbind.wasm` 和 `crossbind.data.txt` 作為 bundle 的資源輸出。',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        '單獨的 Rollup 沒有基礎路徑，因此 bundle 會從網站根目錄載入它們。它也沒有開發伺服器：`rollup -c -w` 會在原生檔案變更時重新建置 wasm，但不會有任何東西重新載入頁面。',
    "As an app's page": '作為應用程式的頁面',
    "`crossbind app build` runs `rollup -c`, or `rolldown -c` for a project with a `rolldown.config.js`, and makes a desktop or mobile app of the page ([Apps](/guide/apps/)). `crossbind app dev` serves the page itself, which the tool's watch builds again, and opens the app on it: [The tool](/reference/cli/app/#tool) has the watch's options and the page's folder.":
        '`crossbind app build` 會執行 `rollup -c`（有 `rolldown.config.js` 的專案則執行 `rolldown -c`），並用頁面製作桌面或行動應用程式（[應用程式](/guide/apps/)）。`crossbind app dev` 會自行提供頁面（頁面由工具的監看模式重新建置），並在該頁面上開啟應用程式：監看的選項和頁面所在的資料夾請見[工具](/reference/cli/app/#tool)。',
    Threads: '執行緒',
    "A library built with `target.runtime: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "以 `target.runtime: 'mt'` 建置的函式庫無論在哪裡執行都需要隔離標頭，而 Rollup 只負責寫出 bundle：由使用該函式庫的應用程式送出這些標頭（[執行緒與 worker](/guide/threads/#coop-coep)）。",
    'Check it': '驗證',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` 執行時沒有錯誤，`dist/` 中包含你的 bundle、`crossbind.js` 和 `crossbind.wasm`。',
    'With `-w`, editing a `.cpp` file builds again.': '使用 `-w` 時，編輯 `.cpp` 檔案會重新建置。',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        '使用該函式庫的專案可以呼叫它：先 `await initNative()`，再呼叫函式。',
    Pitfalls: '常見陷阱',
    '**Native sources elsewhere.** The watch takes `paths.native`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**原生原始碼在其他位置。**監看使用 `paths.native`，未設定時為 `src/native`：原始碼移到其他位置後需要設定它，否則對它們的編輯不會觸發任何建置。',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**用於 Node 的 IIFE 或 UMD 函式庫。**載入器需要標準模組：請使用 `esm` 或 `cjs`。',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**把膠水程式碼打包進函式庫。**外掛會把 `/crossbind.js` 排除在外，讓使用該函式庫的專案載入建置好的那一份：不要打包它。',
};
