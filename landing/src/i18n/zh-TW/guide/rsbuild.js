// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Chinese (Taiwan), keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        '把 crossbind 加入 Rsbuild 專案：把 crossbind() 放進 Rsbuild 的 plugins，以它的 Rspack 建置，並提供開發伺服器和預覽伺服器的標頭。',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '放在 Rsbuild plugins 中的 `crossbind()` 會在每個網頁環境中以 Rsbuild 的 Rspack 建置頁面，並為 Rsbuild 的開發伺服器和預覽伺服器提供頁面所需的內容。它適用於 Rsbuild 2，可以搭配它的任何框架外掛。',
    'Set up': '設定',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        '它要放在 Rsbuild 自己的 `plugins` 中，而不是 `tools.rspack` 中。不使用 Rsbuild 的 Rspack 以與 Webpack 相同的方式使用它：請參閱 [Webpack 與 Rspack](/guide/webpack-rspack/)。專案的其餘部分對每個打包工具都一樣：[瀏覽器](/guide/browser/#setup)。',
    'What crossbind() adds': 'crossbind() 加入了什麼',
    'Header and `.rs` imports become modules in every web environment.': '在每個網頁環境中，標頭檔和 `.rs` 匯入都會變成模組。',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` 會把 `crossbind.js` 和 `crossbind.wasm` 放在建置產物旁。',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` 會提供膠水程式碼，在 C++ 修改後重新連結並重新載入頁面，還會送出隔離標頭；`rsbuild preview` 也會送出這些標頭。在正式環境中由主機送出它們：[執行緒與 worker](/guide/threads/#coop-coep)。',
    'Check it': '驗證',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`：頁面的 C++ 呼叫會回傳結果，`/crossbind.js` 和 `/crossbind.wasm` 都沒有 404。',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`：`dist/` 中包含 `crossbind.js` 和 `crossbind.wasm`。',
    '`npx rsbuild preview`: the same page works from the build.': '`npx rsbuild preview`：同一個頁面可以從建置產物正常運作。',
    Pitfalls: '常見陷阱',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**把外掛放在 Rspack 的工具設定中。**放在 `tools.rspack.plugins` 中時，它會像 Webpack 的整合一樣建置，但 Rsbuild 的伺服器既拿不到膠水程式碼的中介軟體，也拿不到標頭：請把它放在 `plugins` 中。',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**伺服器環境。**crossbind 只在網頁環境中加入它的部分：C++ 在瀏覽器中執行。',
};
